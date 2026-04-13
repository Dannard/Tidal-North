"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(payload.message || "Unable to subscribe right now.");
        return;
      }

      setStatus("success");
      setMessage(payload.message || "Thanks for joining.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network issue. Please try again.");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <label htmlFor="newsletter-email" className="block text-xs uppercase tracking-[0.15em] text-white/70">
        Join the coastal bulletin
      </label>
      <div className="flex flex-col gap-3 md:flex-row">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          placeholder="you@example.com"
          className="w-full border border-white/20 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/50"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="bg-seafoam px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink disabled:opacity-60"
        >
          {status === "loading" ? "Joining..." : "Subscribe"}
        </button>
      </div>
      {message ? (
        <p className={`text-sm ${status === "error" ? "text-red-300" : "text-seafoam"}`}>{message}</p>
      ) : null}
    </form>
  );
}
