"use client";

import { useState } from "react";
import { CircleCheck, CircleX } from "lucide-react";

import { candidateSecurity } from "@/data/candidate-security";

type Result =
  | { kind: "error"; message: string }
  | { kind: "genuine" }
  | { kind: "fake"; lookalike: boolean };

/**
 * Checks the domain of an email address a candidate pastes in. Runs entirely
 * in the browser; nothing is sent anywhere.
 */
export default function SenderCheck() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const check = (event: React.FormEvent) => {
    event.preventDefault();
    const address = value.trim().toLowerCase();
    const at = address.lastIndexOf("@");

    if (at < 1 || at === address.length - 1) {
      setResult({ kind: "error", message: "Enter the sender's full email address." });
      return;
    }

    const domain = address.slice(at + 1);
    if (domain === candidateSecurity.officialDomain) {
      setResult({ kind: "genuine" });
    } else {
      setResult({ kind: "fake", lookalike: domain.includes("ubique") });
    }
  };

  return (
    <div className="rounded-card border-line border bg-white p-6">
      <h3 className="text-navy font-bold">Check a sender&rsquo;s address</h3>
      <p className="text-muted mt-1 text-sm">
        Paste the full email address. The check runs in your browser and
        nothing is sent to us.
      </p>

      <form onSubmit={check} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="sender-check" className="sr-only">
          Sender&rsquo;s email address
        </label>
        <input
          id="sender-check"
          type="text"
          inputMode="email"
          autoComplete="off"
          spellCheck={false}
          placeholder="name@example.com"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setResult(null);
          }}
          className="rounded-control border-line text-ink focus:border-brand flex-1 border px-4 py-3 outline-none"
        />
        <button
          type="submit"
          className="rounded-control bg-navy hover:bg-brand px-6 py-3 font-semibold text-white transition-colors"
        >
          Check
        </button>
      </form>

      <div aria-live="polite" className="mt-3 text-sm">
        {result?.kind === "error" && (
          <p className="text-danger">{result.message}</p>
        )}

        {result?.kind === "genuine" && (
          <p className="text-accent-dark flex items-start gap-2">
            <CircleCheck size={18} aria-hidden="true" className="shrink-0" />
            This is our official domain. Senders can be faked, so if anything
            feels wrong, forward the message to{" "}
            {candidateSecurity.verifyEmail} and we&rsquo;ll confirm.
          </p>
        )}

        {result?.kind === "fake" && (
          <p className="text-danger flex items-start gap-2">
            <CircleX size={18} aria-hidden="true" className="shrink-0" />
            {result.lookalike
              ? "This is a look-alike domain, not Ubique Systems. "
              : "This is not a Ubique Systems address. "}
            Don&rsquo;t reply, pay or share documents.
          </p>
        )}
      </div>
    </div>
  );
}
