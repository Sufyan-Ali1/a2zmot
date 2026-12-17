"use client";

import { useEffect, useId, useState } from "react";
import styles from "./MathCaptcha.module.css";

type Challenge = { id: string; question: string };

export function MathCaptcha() {
  const id = useId();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [error, setError] = useState("");
  const [answer, setAnswer] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/forms/captcha", { cache: "no-store", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10_000)]) });
        const result = await response.json();
        if (!response.ok || typeof result.id !== "string" || typeof result.question !== "string") throw new Error("Unable to load the question. Please try again.");
        if (!controller.signal.aborted) setChallenge({ id: result.id, question: result.question });
      } catch {
        if (!controller.signal.aborted) setError("Unable to load the question. Please try again.");
      }
    }
    void load();
    return () => controller.abort();
  }, [attempt]);

  function refresh() {
    setChallenge(null);
    setError("");
    setAnswer("");
    setAttempt((value) => value + 1);
  }

  return (
    <fieldset className={styles.captcha}>
      <legend>Security check *</legend>
      <input type="hidden" name="captchaId" value={challenge?.id || ""} />
      <div className={styles.controls}>
        <label htmlFor={`${id}-answer`}>{challenge ? <>What is <strong>{challenge.question}</strong>?</> : "Your answer"}</label>
        <input id={`${id}-answer`} name="captchaAnswer" type="text" inputMode="numeric" pattern="[0-9]{1,3}" maxLength={3} autoComplete="off" placeholder="Answer" value={answer} onChange={(event) => setAnswer(event.target.value)} required disabled={!challenge} aria-describedby={`${id}-hint`} />
        <button type="button" onClick={refresh} disabled={!challenge && !error} aria-label="Load a new question" title="New question">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.64-6.36L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
        </button>
      </div>
      <p id={`${id}-hint`} role="status">{error || (!challenge ? "Loading addition question…" : "Add the two numbers to send your enquiry.")}</p>
    </fieldset>
  );
}
