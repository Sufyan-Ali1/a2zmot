import assert from "node:assert/strict";
import pg from "pg";
import { randomUUID } from "node:crypto";
import { buildContactPayload } from "../lib/enquiries/payload.ts";

export async function runEnquiryCases(t, { origin, apiUser, apiKey, databaseUrl, cookie }) {
  const pool = new pg.Pool({ connectionString: databaseUrl, max: 2 });
  t.after(() => pool.end());
  const contact = { fullName: "Test Customer", phone: "01234567890", email: "CUSTOMER@example.com", postcode: "cm23 3lj", registration: "ab12 cde", appointmentDate: "9999-12-31", message: "Please contact me about an MOT." };
  const fleetData = new FormData();
  for (const [key, value] of Object.entries({ fullName: "Fleet Customer", phone: "01234567890", email: "fleet@example.com", businessName: "Test Company", appointmentDate: "9999-12-31", message: "" })) fleetData.set(key, value);
  fleetData.append("vehicleTypes", "Cars"); fleetData.append("vehicleTypes", "Vans"); fleetData.append("services", "MOT Testing");
  const fleet = buildContactPayload(fleetData, "fleet");
  const credentials = { "X-API-User": apiUser, "X-API-Key": apiKey };
  const post = (path, input, headers = {}) => fetch(`${origin}${path}`, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(input) });
  const count = async () => Number((await pool.query("SELECT COUNT(*) FROM enquiries")).rows[0].count);
  const resetLimits = () => pool.query("DELETE FROM enquiry_rate_limits");
  await t.test("confirmation page renders A2Z branding, contact actions and a controllable home countdown", async () => {
    const response = await fetch(`${origin}/enquiry-success`);
    assert.equal(response.status, 200);
    const html = (await response.text()).replace(/<!--.*?-->/gs, "");
    assert.ok(html.includes("Enquiry <span") && html.includes("received!"));
    assert.ok(html.includes("A2Z MOT Testing"));
    assert.ok(html.includes("tel:01279757777"));
    assert.ok(html.includes("mailto:a2zmottesting@gmail.com"));
    assert.ok(html.includes("Returning home in") && html.includes("Stay on this page"));
    assert.ok(html.includes("subject to availability and confirmation"));
    assert.match(html, /name="robots" content="noindex, nofollow"/);
    assert.ok(!html.includes("Vogue Technics"));
  });
  const captcha = async () => {
    const response = await fetch(`${origin}/api/forms/captcha`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    const body = await response.json();
    assert.deepEqual(Object.keys(body).sort(), ["expiresAt", "id", "question"]);
    const numbers = body.question.match(/^(\d+) \+ (\d+)$/);
    assert.ok(numbers);
    return { captchaId: body.id, captchaAnswer: String(Number(numbers[1]) + Number(numbers[2])) };
  };

  await t.test("overview shows four date-based cards with London day, Monday week and calendar month boundaries", async () => {
    const ids = [];
    const load = async () => {
      const response = await fetch(`${origin}/admin`, { headers: { Cookie: cookie } });
      assert.equal(response.status, 200);
      assert.match(response.headers.get("cache-control"), /private|no-store/);
      return (await response.text()).replace(/<!--.*?-->/gs, "");
    };
    const counts = (html) => Object.fromEntries([...html.matchAll(/data-metric="([^"]+)"[^>]*>([\s\S]*?)<p[^>]*data-count="(\d+)"/g)].map((match) => [match[1], Number(match[3])]));
    assert.deepEqual(counts(await load()), { total: 0, today: 0, week: 0, month: 0 });
    const bounds = (await pool.query(`SELECT
      (date_trunc('day', NOW() AT TIME ZONE 'Europe/London') AT TIME ZONE 'Europe/London') AS start,
      ((date_trunc('day', NOW() AT TIME ZONE 'Europe/London') + INTERVAL '1 day') AT TIME ZONE 'Europe/London') AS finish,
      (date_trunc('week', NOW() AT TIME ZONE 'Europe/London') AT TIME ZONE 'Europe/London') AS week_start,
      ((date_trunc('week', NOW() AT TIME ZONE 'Europe/London') + INTERVAL '1 week') AT TIME ZONE 'Europe/London') AS week_finish,
      (date_trunc('month', NOW() AT TIME ZONE 'Europe/London') AT TIME ZONE 'Europe/London') AS month_start,
      ((date_trunc('month', NOW() AT TIME ZONE 'Europe/London') + INTERVAL '1 month') AT TIME ZONE 'Europe/London') AS month_finish`)).rows[0];
    const start = bounds.start.getTime(); const finish = bounds.finish.getTime();
    const weekStart = bounds.week_start.getTime(); const weekFinish = bounds.week_finish.getTime();
    const monthStart = bounds.month_start.getTime(); const monthFinish = bounds.month_finish.getTime();
    const cases = [start-1, start, start+1000, finish-1, finish, weekStart-1, weekStart, weekFinish-1, weekFinish, monthStart-1, monthStart, monthFinish-1, monthFinish];
    try {
      for (const [index, timestamp] of cases.entries()) {
        const status = ["NEW", "IN_PROGRESS", "CLOSED"][index % 3];
        const id = randomUUID(); ids.push(id);
        await pool.query("INSERT INTO enquiries (id,type,source,full_name,phone,email,message,details,status,created_at) VALUES ($1,'contact','website','Overview Test','01234567890','overview@example.com','', '{}'::jsonb,$2,$3)", [id,status,new Date(timestamp)]);
      }
      const html = await load();
      const within = (from, to) => cases.filter((timestamp) => timestamp >= from && timestamp < to).length;
      assert.deepEqual(counts(html), { total: cases.length, today: within(start,finish), week: within(weekStart,weekFinish), month: within(monthStart,monthFinish) });
      assert.ok(html.includes("This week’s enquiries") && html.includes("This month’s enquiries"));
      assert.ok(!html.includes("Enquiry status") && !html.includes('scope="col">Status</th>'));
      assert.ok(html.includes('aria-label="Admin navigation"') && html.includes('href="/admin/enquiries"'));
      assert.ok(html.includes("Today’s enquiries") && html.includes("Received today in London"));
      assert.ok(html.includes('aria-label="Open navigation"') && html.includes('aria-label="Collapse sidebar"'));
      for (const headers of [{}, { Cookie: "a2z_admin_session=invalid" }, credentials]) {
        const response = await fetch(`${origin}/admin`, { headers, redirect: "manual" });
        const body = await response.text();
        assert.ok(!body.includes('data-metric="total"') && !body.includes("overview@example.com"));
        assert.ok(response.headers.get("location")?.includes("/admin/login") || body.includes("/admin/login"));
      }
      const login = await fetch(`${origin}/admin/login`);
      assert.ok(!(await login.text()).includes('aria-label="Admin navigation"'));
    } finally { await pool.query("DELETE FROM enquiries WHERE id=ANY($1::uuid[])", [ids]); }
  });

  await t.test("admin inbox has an honest empty state", async () => {
    const response = await fetch(`${origin}/admin/enquiries`, { headers: { Cookie: cookie } });
    const html = await response.text();
    assert.ok(html.includes("No enquiries yet"));
    assert.ok(!html.includes("data-enquiry-id="));
    assert.equal((html.match(/aria-disabled="true"/g) || []).length, 2);
  });

  await t.test("enquiry listing API requires an admin session and returns an empty paginated result", async () => {
    for (const headers of [{}, { Cookie: "a2z_admin_session=invalid" }, credentials]) {
      const response = await fetch(`${origin}/api/admin/enquiries`, { headers, redirect: "manual" });
      assert.equal(response.status, 401);
      assert.equal(response.headers.get("location"), null);
      assert.equal(response.headers.get("cache-control"), "no-store");
      assert.deepEqual(await response.json(), { error: "Authentication required." });
    }
    const response = await fetch(`${origin}/api/admin/enquiries`, { headers: { Cookie: cookie } });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { success: true, data: [], pagination: { page: 1, pageSize: 10, total: 0, totalPages: 1, hasNextPage: false, hasPreviousPage: false } });
    assert.equal((await post("/api/admin/enquiries", {}, { Cookie: cookie })).status, 405);
  });

  await t.test("website forms render and browser bundles contain no API or database secrets", async () => {
    const assets = new Set();
    for (const path of ["/contact-us", "/fleet-services"]) {
      const response = await fetch(`${origin}${path}`, { signal: AbortSignal.timeout(60_000) });
      assert.equal(response.status, 200);
      const html = await response.text();
      assert.ok(html.includes("Security check"));
      assert.ok(html.includes('name="captchaAnswer"'));
      const submitButton = html.match(/<button[^>]*type="submit"[^>]*>/)?.[0];
      assert.ok(submitButton && !/\bdisabled=/.test(submitButton));
      assert.ok(!html.includes("challenges.cloudflare.com"));
      const date = html.match(/<input[^>]*name="appointmentDate"[^>]*>/)?.[0];
      assert.ok(date && /\brequired=/.test(date));
      const message = html.match(/<textarea[^>]*name="message"[^>]*>/)?.[0];
      assert.ok(message && !/\brequired=/.test(message));
      if (path === "/contact-us") {
        const postcode = html.match(/<input[^>]*name="postcode"[^>]*>/)?.[0];
        assert.ok(postcode && !/\brequired=/.test(postcode));
      }
      for (const secret of [apiKey, databaseUrl]) assert.ok(!html.includes(secret));
      for (const match of html.matchAll(/<script[^>]*src="([^"]+)"/g)) if (match[1].startsWith("/_next/")) assets.add(match[1].replaceAll("&amp;", "&"));
    }
    assert.ok(assets.size > 0);
    const scripts = await Promise.all([...assets].map(async (path) => {
      const response = await fetch(`${origin}${path}`);
      assert.equal(response.status, 200);
      return response.text();
    }));
    const browserCode = scripts.join("\n");
    assert.ok(browserCode.includes("/api/forms/contact"));
    assert.ok(browserCode.includes("/api/forms/captcha"));
    assert.ok(!browserCode.includes("challenges.cloudflare.com"));
    for (const secret of [apiKey, databaseUrl]) assert.ok(!browserCode.includes(secret));
  });

  await t.test("requires both API credentials; admin cookies cannot substitute for the key", async () => {
    const before = await count();
    for (const headers of [{}, { "X-API-User": apiUser }, { "X-API-Key": apiKey }, { ...credentials, "X-API-Key": "wrong".repeat(10) }, { ...credentials, "X-API-User": "wrong_user" }, { Cookie: cookie }]) {
      const response = await post("/api/enquiries/contact", contact, headers);
      assert.equal(response.status, 401);
      assert.equal(response.headers.get("access-control-allow-origin"), null);
      assert.deepEqual(await response.json(), { error: "Invalid API credentials." });
    }
    assert.equal(await count(), before);
  });
  await t.test("persists contact and fleet submissions with normalized fields", async () => {
    for (const [type, payload] of [["contact", contact], ["fleet", fleet]]) {
      const response = await post("/api/enquiries/contact", payload, credentials);
      assert.equal(response.status, 201, await response.clone().text());
      assert.equal(response.headers.get("cache-control"), "no-store");
      const body = await response.json();
      assert.deepEqual(Object.keys(body).sort(), ["createdAt", "id", "success"]);
      assert.match(body.id, /^[a-f0-9-]{36}$/);
      const row = (await pool.query("SELECT * FROM enquiries WHERE id=$1", [body.id])).rows[0];
      assert.equal(row.type, "contact");
      assert.equal(row.source, "api");
      assert.equal(row.status, "NEW");
      assert.equal(row.email, payload.email.toLowerCase());
      if (type === "contact") assert.equal(row.details.registration, "AB12 CDE");
      else {
        assert.ok(row.message.includes("Business name: Test Company"));
        assert.ok(row.message.includes("Vehicle types: Cars, Vans"));
        assert.ok(row.message.includes("Services required: MOT Testing"));
        assert.equal(row.details.appointmentDate, "9999-12-31");
        assert.equal(row.details.registration, "");
      }
    }
  });
  await t.test("postcode and message may be omitted, but every submission requires a date", async () => {
    const minimal = { ...contact };
    delete minimal.postcode;
    delete minimal.message;
    for (const payload of [minimal, { ...minimal, postcode: "", message: "" }]) {
      const response = await post("/api/enquiries/contact", payload, credentials);
      assert.equal(response.status, 201);
      const { id } = await response.json();
      const row = (await pool.query("SELECT * FROM enquiries WHERE id=$1", [id])).rows[0];
      assert.equal(row.message, "");
      assert.equal(row.details.postcode, "");
    }
    for (const payload of [minimal, fleet]) {
      const withoutDate = { ...payload };
      delete withoutDate.appointmentDate;
      assert.equal((await post("/api/enquiries/contact", withoutDate, credentials)).status, 400);
      assert.equal((await post("/api/forms/contact", { ...withoutDate, captchaId: "missing", captchaAnswer: "0" }, { Origin: origin })).status, 400);
    }
  });
  await t.test("rejects invalid fields, missing or invalid dates, and client-supplied status", async () => {
    const before = await count();
    for (const invalid of [{ ...contact, email: "invalid" }, { ...contact, fullName: " " }, { ...contact, appointmentDate: "" }, { ...contact, appointmentDate: null }, { ...contact, appointmentDate: "2000-01-01" }, { ...contact, appointmentDate: "9999-02-30" }, { ...contact, status: "CLOSED" }, { ...contact, message: "x".repeat(5001) }, { ...contact, phone: { bad: true } }]) {
      assert.equal((await post("/api/enquiries/contact", invalid, credentials)).status, 400);
    }
    assert.equal((await post("/api/enquiries/contact", { ...fleet, services: ["unsupported"] }, credentials)).status, 400);
    assert.equal(await count(), before);
  });
  await t.test("enforces JSON, body size, allowed methods and enquiry types", async () => {
    assert.equal((await post("/api/enquiries/contact", contact, { ...credentials, "Content-Type": "text/plain" })).status, 415);
    assert.equal((await post("/api/enquiries/contact", { ...contact, message: "x".repeat(33_000) }, credentials)).status, 413);
    assert.equal((await fetch(`${origin}/api/enquiries/contact`, { method: "POST", headers: { ...credentials, "Content-Type": "application/json" }, body: "{" })).status, 400);
    assert.equal((await fetch(`${origin}/api/enquiries/contact`)).status, 405);
    assert.equal((await post("/api/enquiries/unknown", contact, credentials)).status, 404);
    assert.equal((await post("/api/enquiries/fleet", fleet, credentials)).status, 404);
    assert.equal((await post("/api/forms/fleet", fleet, { Origin: origin })).status, 404);
  });
  await t.test("rejects wrong origins and honeypots before accepting public forms", async () => {
    const before = await count();
    assert.equal((await post("/api/forms/contact", contact, { Origin: "https://untrusted.example" })).status, 403);
    assert.equal((await post("/api/forms/contact", contact)).status, 403);
    assert.equal((await post("/api/forms/contact", { ...contact, website: "spam" }, { Origin: origin })).status, 400);
    assert.equal(await count(), before);
  });
  await t.test("addition questions reject wrong, expired and previously attempted answers", async () => {
    const before = await count();
    assert.equal((await post("/api/forms/contact", contact, { Origin: origin })).status, 400);
    const wrong = await captcha();
    assert.equal((await post("/api/forms/contact", { ...contact, ...wrong, captchaAnswer: "999" }, { Origin: origin })).status, 403);
    assert.equal((await post("/api/forms/contact", { ...contact, ...wrong }, { Origin: origin })).status, 403);
    const expired = await captcha();
    await pool.query("UPDATE enquiry_captchas SET expires_at=NOW()-INTERVAL '1 second' WHERE id=$1", [expired.captchaId]);
    assert.equal((await post("/api/forms/contact", { ...contact, ...expired }, { Origin: origin })).status, 403);
    assert.equal((await post("/api/forms/contact", { ...contact, captchaId: "not-a-uuid", captchaAnswer: "1" }, { Origin: origin })).status, 400);
    assert.equal(await count(), before);
  });
  await t.test("both public forms save after a correct sum and reject a redeemed question", async () => {
    for (const payload of [contact, fleet]) {
      const input = { ...payload, website: "", ...await captcha() };
      const response = await post("/api/forms/contact", input, { Origin: origin });
      assert.equal(response.status, 201, await response.clone().text());
      const { id } = await response.json();
      const row = (await pool.query("SELECT * FROM enquiries WHERE id=$1", [id])).rows[0];
      assert.equal(row.source, "website");
      assert.ok(!JSON.stringify(row).includes("captchaAnswer"));
      assert.equal((await post("/api/forms/contact", input, { Origin: origin })).status, 403);
    }
  });
  await t.test("one addition question accepts at most one concurrent submission", async () => {
    const before = await count();
    const input = { ...contact, ...await captcha() };
    const responses = await Promise.all([post("/api/forms/contact", input, { Origin: origin }), post("/api/forms/contact", input, { Origin: origin })]);
    assert.deepEqual(responses.map((response) => response.status).sort(), [201, 403]);
    assert.equal(await count(), before+1);
  });
  await t.test("stores SQL-looking messages as data without executing them", async () => {
    const message = "Test'); DROP TABLE enquiries; --";
    const response = await post("/api/enquiries/contact", { ...contact, message }, credentials);
    assert.equal(response.status, 201);
    const { id } = await response.json();
    assert.equal((await pool.query("SELECT message FROM enquiries WHERE id=$1", [id])).rows[0].message, message);
  });
  await t.test("PostgreSQL rate limit permits one final request atomically", async () => {
    await resetLimits();
    await pool.query("INSERT INTO enquiry_rate_limits (key, attempts, reset_at) VALUES ('api:global', 99, NOW() + INTERVAL '1 minute')");
    const before = await count();
    const responses = await Promise.all([post("/api/enquiries/contact", contact, credentials), post("/api/enquiries/contact", contact, credentials)]);
    assert.deepEqual(responses.map((response) => response.status).sort(), [201, 429]);
    assert.equal(await count(), before + 1);
    assert.ok(Number(responses.find((response) => response.status === 429).headers.get("retry-after")) > 0);
  });
  await t.test("public global and trusted-address limits reject before CAPTCHA/storage", async () => {
    await resetLimits();
    await pool.query("INSERT INTO enquiry_rate_limits (key, attempts, reset_at) VALUES ('website:global', 100, NOW() + INTERVAL '15 minutes')");
    assert.equal((await post("/api/forms/contact", { ...contact, captchaId: "missing", captchaAnswer: "0" }, { Origin: origin })).status, 429);
    await resetLimits();
    const before = await count();
    for (let i = 0; i < 5; i++) assert.equal((await post("/api/forms/contact", { ...contact, captchaId: "00000000-0000-0000-0000-000000000000", captchaAnswer: "0" }, { Origin: origin, "x-test-client-ip": "192.0.2.1" })).status, 403);
    assert.equal((await post("/api/forms/contact", { ...contact, captchaId: "missing", captchaAnswer: "0" }, { Origin: origin, "x-test-client-ip": "192.0.2.1" })).status, 429);
    assert.equal(await count(), before);
    await resetLimits();
  });
  await t.test("question endpoint rejects cross-site requests and throttles challenge creation", async () => {
    assert.equal((await fetch(`${origin}/api/forms/captcha`, { headers: { "sec-fetch-site": "cross-site" } })).status, 403);
    await pool.query("INSERT INTO enquiry_rate_limits (key, attempts, reset_at) VALUES ('captcha:global', 1000, NOW()+INTERVAL '15 minutes') ON CONFLICT (key) DO UPDATE SET attempts=1000, reset_at=NOW()+INTERVAL '15 minutes'");
    assert.equal((await fetch(`${origin}/api/forms/captcha`)).status, 429);
    await resetLimits();
  });
  await t.test("database failures do not report success or expose internal details", async () => {
    const existingId = (await pool.query("SELECT id FROM enquiries LIMIT 1")).rows[0].id;
    await pool.query("ALTER TABLE enquiries RENAME TO enquiries_unavailable");
    try {
      const response = await post("/api/enquiries/contact", contact, credentials);
      assert.equal(response.status, 503);
      const body = await response.text();
      assert.ok(!body.includes("enquiries_unavailable") && !body.includes(databaseUrl) && !body.includes(apiKey));
      assert.equal((await post("/api/enquiries/contact", contact)).status, 401);
      const admin = await fetch(`${origin}/admin/enquiries`, { headers: { Cookie: cookie } });
      const html = await admin.text();
      assert.ok(html.includes("Unable to load enquiries"));
      assert.ok(!html.includes("No enquiries yet") && !html.includes("enquiries_unavailable"));
      const overview = await fetch(`${origin}/admin`, { headers: { Cookie: cookie } });
      const overviewHtml = await overview.text();
      assert.ok(overviewHtml.includes("Unable to load overview") && !overviewHtml.includes('data-metric="total"'));
      const listing = await fetch(`${origin}/api/admin/enquiries`, { headers: { Cookie: cookie } });
      assert.equal(listing.status, 503);
      const errorText = await listing.text();
      assert.ok(!errorText.includes("enquiries_unavailable") && !errorText.includes(databaseUrl));
      assert.equal((await fetch(`${origin}/api/admin/enquiries`)).status, 401);
      const detailPage = await fetch(`${origin}/admin/enquiries/${existingId}`, { headers: { Cookie: cookie } });
      const detailHtml = await detailPage.text();
      assert.ok(detailHtml.includes("Unable to load enquiry"));
      assert.ok(!detailHtml.includes("enquiries_unavailable") && !detailHtml.includes("data-enquiry-detail-id="));
    } finally { await pool.query("ALTER TABLE enquiries_unavailable RENAME TO enquiries"); }
  });
  await t.test("admin table paginates ten rows with stable ordering and protects every page", async () => {
    const inserted = await pool.query(`
      INSERT INTO enquiries (id, type, source, full_name, phone, email, message, details, created_at)
      SELECT gen_random_uuid(), CASE WHEN n=23 THEN 'fleet' ELSE 'contact' END, 'website',
        'Pagination Customer ' || n, '01234567890', 'private-customer@example.com',
        CASE WHEN n=23 THEN 'Private message <script>window.bad=1</script>' ELSE 'Pagination message ' || n END,
        CASE WHEN n=23 THEN '{"businessName":"Legacy Fleet Co","vehicleTypes":["Vans"],"services":["MOT Testing"]}'::jsonb
          ELSE '{"appointmentDate":"9999-12-31","registration":"AB12 CDE"}'::jsonb END,
        CASE WHEN n=23 THEN '2101-01-01'::timestamptz ELSE '2100-01-01'::timestamptz END
      FROM generate_series(1,23) AS n RETURNING id
    `);
    try {
      const expected = (await pool.query("SELECT id FROM enquiries ORDER BY created_at DESC, id DESC")).rows.map((row) => row.id);
      const pageCount = Math.ceil(expected.length / 10);
      const ids = (html) => [...html.matchAll(/data-enquiry-id="([^"]+)"/g)].map((match) => match[1]);
      const load = async (query) => {
        const response = await fetch(`${origin}/admin/enquiries${query}`, { headers: { Cookie: cookie } });
        assert.equal(response.status, 200);
        assert.match(response.headers.get("cache-control"), /private|no-store/);
        return response.text();
      };
      const loadJson = async (query = "") => {
        const response = await fetch(`${origin}/api/admin/enquiries${query}`, { headers: { Cookie: cookie } });
        assert.equal(response.status, 200);
        assert.equal(response.headers.get("cache-control"), "no-store");
        const body = await response.json();
        assert.equal(body.success, true);
        assert.equal(body.pagination.total, expected.length);
        assert.equal(body.pagination.pageSize, 10);
        assert.equal(body.pagination.totalPages, pageCount);
        assert.ok(!JSON.stringify(body).includes(apiKey) && !JSON.stringify(body).includes(databaseUrl));
        return body;
      };
      const overview = await fetch(`${origin}/admin`, { headers: { Cookie: cookie } });
      const overviewHtml = await overview.text();
      assert.deepEqual([...overviewHtml.matchAll(/data-recent-enquiry-id="([^"]+)"/g)].map((match) => match[1]), expected.slice(0,5));
      assert.ok(overviewHtml.includes(`/admin/enquiries/${expected[0]}?from=overview`));
      const fromOverview = await fetch(`${origin}/admin/enquiries/${expected[0]}?from=overview`, { headers: { Cookie: cookie } });
      assert.ok((await fromOverview.text()).includes("Back to overview"));
      const visited = [];
      for (let page=1; page<=pageCount; page++) {
        const html = await load(`?page=${page}`);
        const rows = ids(html);
        assert.deepEqual(rows, expected.slice((page-1)*10, page*10));
        assert.ok(!html.includes('scope="col">Status</th>'));
        const json = await loadJson(`?page=${page}`);
        assert.deepEqual(json.data.map((entry) => entry.id), rows);
        assert.equal(json.pagination.page, page);
        assert.equal(json.pagination.hasNextPage, page < pageCount);
        assert.equal(json.pagination.hasPreviousPage, page > 1);
        for (const entry of json.data) {
          assert.deepEqual(Object.keys(entry).sort(), ["createdAt", "details", "email", "fullName", "id", "message", "phone", "source", "status", "type"]);
          assert.ok(Number.isFinite(Date.parse(entry.createdAt)));
        }
        assert.ok(html.includes(`aria-label="Page ${page}"`));
        assert.ok(html.includes('aria-current="page"'));
        for (const rowId of rows) assert.ok(html.includes(`/admin/enquiries/${rowId}?page=${page}`));
        visited.push(...rows);
      }
      assert.deepEqual(visited, expected);
      assert.equal(new Set(visited).size, expected.length);
      for (const query of ["?page=-1", "?page=abc", "?page=1.5", "?page=2&page=3"]) assert.deepEqual(ids(await load(query)), expected.slice(0, 10));
      assert.deepEqual(ids(await load("?page=999999")), expected.slice((pageCount-1)*10));
      assert.deepEqual((await loadJson()).data.map((entry) => entry.id), expected.slice(0,10));
      for (const query of ["?page=-1", "?page=abc", "?page=1.5", "?page=2&page=3"]) assert.deepEqual((await loadJson(query)).data.map((entry) => entry.id), expected.slice(0,10));
      assert.deepEqual((await loadJson("?page=999999")).data.map((entry) => entry.id), expected.slice((pageCount-1)*10));
      for (const headers of [{}, { Cookie: "a2z_admin_session=invalid" }, credentials]) {
        const response = await fetch(`${origin}/admin/enquiries?page=2`, { headers, redirect: "manual" });
        const html = await response.text();
        assert.ok(!html.includes("data-enquiry-id=") && !html.includes("private-customer@example.com"));
        assert.ok(response.headers.get("location")?.includes("/admin/login") || html.includes("/admin/login"));
      }
    } finally {
      await pool.query("DELETE FROM enquiries WHERE id = ANY($1::uuid[])", [inserted.rows.map((row) => row.id)]);
    }
  });

  await t.test("admin search filters all four fields with literal matching and preserves pagination", async () => {
    const inserted = await pool.query(`
      INSERT INTO enquiries (id, type, source, full_name, phone, email, message, details)
      SELECT gen_random_uuid(), 'contact', 'website', 'Search Needle ' || n,
        '+44 (7700) 123456', 'needle-search-' || n || '@example.com', '',
        '{"registration":"ZX99 ABC"}'::jsonb
      FROM generate_series(1,12) n RETURNING id
    `);
    const fixtureIds = inserted.rows.map(row => row.id);
    try {
      const expected = (await pool.query("SELECT id FROM enquiries WHERE id = ANY($1::uuid[]) ORDER BY created_at DESC, id DESC", [fixtureIds])).rows.map(row => row.id);
      const load = async (search, page = 1) => {
        const response = await fetch(`${origin}/api/admin/enquiries?${new URLSearchParams({ search, page: String(page) })}`, { headers: { Cookie: cookie } });
        assert.equal(response.status, 200);
        return response.json();
      };
      for (const search of ["search NEEDLE", "NEEDLE-SEARCH-", "zx99abc", "ZX99 A", "7700123456", "+44 7700 123456", "  Search Needle  "]) {
        const result = await load(search);
        assert.equal(result.pagination.total, 12);
        assert.equal(result.pagination.totalPages, 2);
        assert.deepEqual(result.data.map(row => row.id), expected.slice(0,10));
      }
      const second = await load("Search Needle", 2);
      assert.deepEqual(second.data.map(row => row.id), expected.slice(10));
      assert.equal(second.pagination.hasNextPage, false);
      assert.deepEqual((await load("Search Needle", 999)).data.map(row => row.id), expected.slice(10));
      for (const search of ["does-not-exist-needle", "%", "_", "' OR 1=1 --"]) {
        const result = await load(search);
        assert.deepEqual(result.data, []);
        assert.equal(result.pagination.total, 0);
        assert.equal(result.pagination.page, 1);
      }
      const response = await fetch(`${origin}/admin/enquiries?search=Search+Needle&page=2`, { headers: { Cookie: cookie } });
      const html = await response.text();
      assert.deepEqual([...html.matchAll(/data-enquiry-id="([^"]+)"/g)].map(match => match[1]), expected.slice(10));
      assert.ok(html.includes('name="search"') && html.includes('value="Search Needle"'));
      assert.ok(html.includes('href="/admin/enquiries?search=Search+Needle"'));
      const detailResponse = await fetch(`${origin}/admin/enquiries/${expected[10]}?page=2&search=Search+Needle`, { headers: { Cookie: cookie } });
      assert.ok((await detailResponse.text()).includes('href="/admin/enquiries?page=2&amp;search=Search+Needle"'));
      const empty = await fetch(`${origin}/admin/enquiries?search=does-not-exist-needle`, { headers: { Cookie: cookie } });
      assert.ok((await empty.text()).includes("No matching enquiries"));
      const unauthorized = await fetch(`${origin}/api/admin/enquiries?search=Search+Needle`);
      assert.equal(unauthorized.status, 401);
    } finally {
      await pool.query("DELETE FROM enquiries WHERE id = ANY($1::uuid[])", [fixtureIds]);
    }
  });

  await t.test("admin enquiry detail pages show complete records, fleet details and safe contact actions", async () => {
    const cases = [
      { name: "Detail Customer", message: "First line\n<script>window.bad=1</script>", type: "contact", status: "NEW", source: "website", details: { postcode: "CM23 3LJ", registration: "AB12 CDE", appointmentDate: "2027-01-15" } },
      { name: "Fleet Detail Customer", message: fleet.message, type: "contact", status: "IN_PROGRESS", source: "api", details: { appointmentDate: "2027-01-15" } },
      { name: "Legacy Fleet Customer", message: "", type: "fleet", status: "CLOSED", source: "website", details: { businessName: "Legacy Fleet Co", vehicleTypes: ["Vans"], services: ["MOT Testing"] } },
      { name: "Optional Fields Customer", message: "", type: "contact", status: "NEW", source: "website", details: {} },
    ];
    const ids = [];
    try {
      for (const entry of cases) {
        const id = randomUUID();
        ids.push(id);
        await pool.query("INSERT INTO enquiries (id, type, source, full_name, phone, email, message, details, status) VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9)", [id, entry.type, entry.source, entry.name, "+44 1279 757777", "details@example.com", entry.message, JSON.stringify(entry.details), entry.status]);
        const response = await fetch(`${origin}/admin/enquiries/${id}?page=2`, { headers: { Cookie: cookie } });
        assert.equal(response.status, 200);
        assert.match(response.headers.get("cache-control"), /private|no-store/);
        const html = (await response.text()).replace(/<!--.*?-->/gs, "");
        assert.ok(html.includes(`data-enquiry-detail-id="${id}"`));
        assert.ok(html.includes(entry.name) && html.includes("details@example.com"));
        assert.ok(html.includes('href="/admin/enquiries?page=2"'));
        assert.ok(html.includes('href="tel:+441279757777"'));
        assert.ok(html.includes('href="mailto:details%40example.com"'));
        assert.ok(html.includes("Enquiry overview") && html.includes("Customer message"));
        assert.ok(!/>New<|>In progress<|>Closed</.test(html));
        assert.ok(!html.includes(apiKey) && !html.includes(databaseUrl));
        if (entry.name === "Detail Customer") {
          assert.ok(html.includes("AB12 CDE") && html.includes("CM23 3LJ") && html.includes("15 January 2027"));
          assert.ok(html.includes("&lt;script&gt;window.bad=1&lt;/script&gt;"));
          assert.ok(!html.includes("<script>window.bad=1</script>"));
        }
        if (entry.name === "Fleet Detail Customer") assert.ok(html.includes("Business name: Test Company") && !html.includes(">In progress</span>"));
        if (entry.type === "fleet") assert.ok(html.includes("Fleet information") && html.includes("Legacy Fleet Co") && html.includes("Vans") && html.includes("MOT Testing") && !html.includes(">Closed</span>"));
        if (entry.name === "Optional Fields Customer") assert.ok(html.includes("No additional message was provided.") && html.includes("Not provided"));
        for (const headers of [{}, { Cookie: "a2z_admin_session=invalid" }, credentials]) {
          const denied = await fetch(`${origin}/admin/enquiries/${id}`, { headers, redirect: "manual" });
          const body = await denied.text();
          assert.ok(!body.includes(entry.name) && !body.includes("data-enquiry-detail-id="));
          assert.ok(denied.headers.get("location")?.includes("/admin/login") || body.includes("/admin/login"));
        }
      }
      for (const id of ["not-a-uuid", "00000000-0000-0000-0000-000000000000"]) {
        const response = await fetch(`${origin}/admin/enquiries/${id}`, { headers: { Cookie: cookie } });
        const html = await response.text();
        assert.ok(html.includes("Enquiry not found"));
        assert.ok(!html.includes("data-enquiry-detail-id="));
      }
      const invalidPage = await fetch(`${origin}/admin/enquiries/${ids[0]}?page=not-a-page`, { headers: { Cookie: cookie } });
      assert.ok((await invalidPage.text()).includes('href="/admin/enquiries"'));
    } finally { await pool.query("DELETE FROM enquiries WHERE id = ANY($1::uuid[])", [ids]); }
  });

}
