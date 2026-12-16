import "server-only";
import { randomInt, randomUUID } from "node:crypto";
import { getEnquiryPool } from "./db";
import { RequestError } from "./http";

export async function createMathCaptcha() {
  const left = randomInt(1, 21);
  const right = randomInt(1, 21);
  const id = randomUUID();
  await getEnquiryPool().query("DELETE FROM enquiry_captchas WHERE expires_at < NOW()");
  const result = await getEnquiryPool().query<{ expires_at: Date }>(
    "INSERT INTO enquiry_captchas (id, answer, expires_at) VALUES ($1, $2, NOW() + INTERVAL '10 minutes') RETURNING expires_at",
    [id, left + right],
  );
  return { id, question: `${left} + ${right}`, expiresAt: result.rows[0].expires_at.toISOString() };
}

export async function verifyMathCaptcha(id: unknown, answer: unknown) {
  if (typeof id !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id) || typeof answer !== "string" || !/^\d{1,3}$/.test(answer.trim())) {
    throw new RequestError(400, "Please answer the addition question before sending your enquiry.");
  }
  // One attempt per question, shared across instances; wrong and expired
  // answers also consume the question so it cannot be repeatedly guessed.
  const result = await getEnquiryPool().query<{ answer: number; valid: boolean }>(
    "DELETE FROM enquiry_captchas WHERE id=$1 RETURNING answer, expires_at > NOW() AS valid", [id],
  );
  if (!result.rows[0]?.valid || result.rows[0].answer !== Number(answer.trim())) {
    throw new RequestError(403, "The answer is incorrect or the question expired. Please try the new question.");
  }
}
