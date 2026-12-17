"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { buildContactPayload } from "@/lib/enquiries/payload";

export function useEnquirySubmission(type: "contact" | "fleet") {
  const busy = useRef(false);
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const [captchaKey, setCaptchaKey] = useState(0);

  async function submit(form: HTMLFormElement) {
    if (busy.current || !form.reportValidity()) return;
    const data = new FormData(form);
    if (!data.get("captchaId") || !data.get("captchaAnswer")) { setStatus("Please answer the addition question before sending your enquiry."); return; }
    const values = buildContactPayload(data, type);
    busy.current = true;
    setPending(true);
    setStatus("");
    let submitted = false;
    try {
      const response = await fetch("/api/forms/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: String(data.get("website") ?? ""), captchaId: data.get("captchaId"), captchaAnswer: data.get("captchaAnswer") }),
        signal: AbortSignal.timeout(30_000),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        const fieldError = result.errors ? Object.values(result.errors)[0] : null;
        setStatus(typeof fieldError === "string" ? fieldError : result.error || "Unable to send your enquiry. Please try again.");
        return;
      }
      router.replace("/enquiry-success");
      submitted = true;
    } catch { setStatus("Unable to confirm your submission. Please try again or contact the garage."); }
    finally {
      if (!submitted) {
        busy.current = false;
        setPending(false);
        setCaptchaKey((key) => key + 1);
      }
    }
  }
  return { submit, pending, status, captchaKey };
}
