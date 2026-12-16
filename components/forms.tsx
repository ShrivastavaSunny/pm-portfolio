"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { calculateRice } from "@/lib/metrics";
import { profile } from "@/lib/portfolio";

export function RiceCalculator() {
  const [result, setResult] = useState("Adjust assumptions and calculate to see a directional score.");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const score = calculateRice({
      reach: Number(values.get("reach")),
      impact: Number(values.get("impact")),
      confidence: Number(values.get("confidence")),
      effort: Number(values.get("effort")),
    });

    setResult(
      score === null
        ? "Enter valid assumptions; effort must be greater than zero."
        : `Illustrative RICE score: ${score.toLocaleString(undefined, { maximumFractionDigits: 1 })}`,
    );
  };

  return (
    <form className="rice-card" id="riceForm" onSubmit={submit}>
      <div className="rice-card-heading"><span>RICE / 01</span><h3>Prioritization sandbox</h3></div>
      <p>Adjust assumptions to compare opportunities. Scores are directional, not a substitute for discovery.</p>
      <div className="rice-inputs">
        <label>Reach <small>people per time period</small><input defaultValue="1000" min="0" name="reach" required step="1" type="number" /></label>
        <label>
          Impact <small>relative scale</small>
          <select defaultValue="1" name="impact">
            <option value="0.25">0.25 · minimal</option><option value="0.5">0.5 · low</option>
            <option value="1">1 · medium</option><option value="2">2 · high</option><option value="3">3 · massive</option>
          </select>
        </label>
        <label>Confidence <small>evidence strength</small><input defaultValue="70" max="100" min="0" name="confidence" required step="1" type="number" /></label>
        <label>Effort <small>person-months</small><input defaultValue="2" min="0.1" name="effort" required step="0.1" type="number" /></label>
      </div>
      <button className="button button-dark rice-submit" type="submit">Calculate illustrative score <span>↗</span></button>
      <output aria-live="polite" className="rice-result" id="riceResult">{result}</output>
      <p className="formula-note">RICE = (Reach × Impact × Confidence) ÷ Effort</p>
    </form>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    if (String(values.get("website") || "").trim()) {
      setStatus("The verification field must remain empty.");
      return;
    }

    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim();
    const company = String(values.get("company") || "").trim();
    const subject = String(values.get("subject") || "").trim();
    const message = String(values.get("message") || "").trim();
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "Not provided"}`,
      "",
      message,
    ].join("\n");
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Opening an email draft. The message is not sent until you choose to send it.");
    window.location.href = href;
  };

  return (
    <form className="contact-form" id="contactForm" onSubmit={submit}>
      <label>Name<input autoComplete="name" name="name" required /></label>
      <label>Email<input autoComplete="email" name="email" required type="email" /></label>
      <label>Company <span className="optional">(optional)</span><input autoComplete="organization" name="company" /></label>
      <label>Subject<input name="subject" required /></label>
      <label>Message<textarea name="message" required rows={4} /></label>
      <label aria-hidden="true" className="honeypot">Website<input autoComplete="off" name="website" tabIndex={-1} /></label>
      <button className="button button-dark" type="submit">Prepare email <span>↗</span></button>
      <p className="form-privacy">The site does not store or transmit submissions; it opens your email app with a draft for you to review and send.</p>
      <p aria-live="polite" className="form-status" id="formStatus" role="status">{status}</p>
    </form>
  );
}
