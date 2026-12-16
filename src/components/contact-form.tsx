"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");
      setStatus("Thanks — your message has been sent.");
      form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please email me directly.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="contact-form prose-card" onSubmit={handleSubmit}>
      <div className="form-field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required maxLength={100} /></div>
      <div className="form-field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={200} /></div>
      <div className="form-field"><label htmlFor="subject">Subject</label><input id="subject" name="subject" required maxLength={160} /></div>
      <div className="form-field"><label htmlFor="message">Message</label><textarea id="message" name="message" required minLength={10} maxLength={5000} /></div>
      <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <button className="button button-primary" type="submit" disabled={busy}>{busy ? "Sending…" : "Send message ↗"}</button>
      <p className="form-status" aria-live="polite">{status || "Your details are only used to respond to your enquiry."}</p>
    </form>
  );
}
