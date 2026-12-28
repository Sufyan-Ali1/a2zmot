"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./MathCaptcha.module.css";

type Challenge = { left: number; right: number };

function newChallenge(previous?: Challenge | null): Challenge {
  const left = Math.floor(Math.random() * 9) + 1;
  let right = Math.floor(Math.random() * 9) + 1;
  if (previous?.left === left && previous.right === right) right = right % 9 + 1;
  return { left, right };
}

export function MathCaptcha() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    // Generate after hydration; no request, server randomness or database needed.
    const frame = window.requestAnimationFrame(() => setChallenge(newChallenge()));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function refresh() {
    setChallenge(newChallenge(challenge));
    setAnswer("");
    input.current?.setCustomValidity("");
  }

  return (
    <fieldset className={styles.captcha}>
      <legend>Security check *</legend>
      <div className={styles.controls}>
        <label htmlFor={`${id}-answer`}>{challenge ? <>What is <strong>{challenge.left} + {challenge.right}</strong>?</> : "Your answer"}</label>
        <input ref={input} id={`${id}-answer`} name="captchaAnswer" type="text" inputMode="numeric" pattern="[0-9]{1,2}" maxLength={2} autoComplete="off" placeholder="Answer" value={answer}
          onChange={(event) => {
            const value = event.target.value;
            setAnswer(value);
            const correct = challenge && /^\d{1,2}$/.test(value.trim()) && Number(value.trim()) === challenge.left + challenge.right;
            event.target.setCustomValidity(correct ? "" : "Please enter the correct answer to the addition question.");
          }} required disabled={!challenge} aria-describedby={`${id}-hint`} />
        <button type="button" onClick={refresh} aria-label="Load a new question" title="New question">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.64-6.36L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
        </button>
      </div>
      <p id={`${id}-hint`}>Add the two numbers to send your enquiry.</p>
    </fieldset>
  );
}
