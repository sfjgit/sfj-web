"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import styles from "../mhes.module.css";
import { FORM_OPTIONS } from "../content";
import { track } from "../lib/track";

/**
 * Posts to /api/mhes-lead (see app/api/mhes-lead/route.ts), which forwards
 * the lead to the webhook or email endpoint set in MHES_LEAD_WEBHOOK_URL.
 * Without JavaScript the form still submits as a normal POST.
 */
export const LEAD_ENDPOINT = "/api/mhes-lead";

type Status = "idle" | "sending" | "done" | "error";

export default function MeetingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  // Result of a no-JS form POST, which redirects back with ?submitted=1|0.
  useEffect(() => {
    const flag = new URLSearchParams(window.location.search).get("submitted");
    if (flag === "1") setStatus("done");
    if (flag === "0") {
      setStatus("error");
      setError("Some details were missing. Please check the form and try again.");
    }
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setStatus("sending");
    setError("");
    const fd = new FormData(form);
    const payload = {
      ...Object.fromEntries(fd.entries()),
      interest: fd.getAll("interest"),
      consent: fd.get("consent") === "yes",
      page: window.location.href,
      submittedAt: new Date().toISOString(),
    };
    try {
      const res = await fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("meeting_form_submit", {
        designation: String(fd.get("designation") ?? ""),
        day: String(fd.get("day") ?? ""),
        interests: fd.getAll("interest").map(String).join("|"),
      });
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
      setError("Sorry, we couldn't send your request. Please try again, or call or WhatsApp us directly.");
    }
  }

  if (status === "done") {
    return (
      <div className={styles.formDone} role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <p className={styles.formDoneTitle}>Thank you. Your request is in.</p>
        <p>
          We&apos;ll confirm your slot at Stall 30 by email. For anything urgent, call or WhatsApp Nitin Sapre on +91 98200 26044.
        </p>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      action={LEAD_ENDPOINT}
      method="post"
      onSubmit={onSubmit}
      noValidate
      aria-describedby="form-required-note"
    >
      <p id="form-required-note" className={styles.formNote}>
        Fields marked <span aria-hidden="true">*</span>
        <span className={styles.srOnly}>with an asterisk</span> are required.
      </p>

      <div className={styles.formGrid}>
        <Field id="f-name" label="Name" required>
          <input id="f-name" name="name" type="text" autoComplete="name" required />
        </Field>

        <Field id="f-designation" label="Designation" required>
          <select id="f-designation" name="designation" required defaultValue="">
            <option value="" disabled>
              Select
            </option>
            {FORM_OPTIONS.designations.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </Field>

        <Field id="f-institution" label="Institution" required>
          <input id="f-institution" name="institution" type="text" autoComplete="organization" required />
        </Field>

        <Field id="f-city" label="City" required>
          <input id="f-city" name="city" type="text" autoComplete="address-level2" required />
        </Field>

        <Field id="f-email" label="Email" required>
          <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required />
        </Field>

        <Field id="f-mobile" label="Mobile" required>
          <input
            id="f-mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            pattern="\+?[0-9][0-9 \-]{8,16}"
            title="Mobile number, e.g. +91 98200 26044"
            placeholder="+91"
            required
          />
        </Field>

        <Field id="f-day" label="Preferred day" required>
          <select id="f-day" name="day" required defaultValue="">
            <option value="" disabled>
              Select
            </option>
            {FORM_OPTIONS.days.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </Field>

        <Field id="f-slot" label="Preferred time slot (IST)" required>
          <select id="f-slot" name="slot" required defaultValue="">
            <option value="" disabled>
              Select
            </option>
            {FORM_OPTIONS.slots.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset className={styles.fieldset}>
        <legend>Interest</legend>
        <div className={styles.checkGroup}>
          {FORM_OPTIONS.interests.map((i) => (
            <label key={i} className={styles.checkChip}>
              <input type="checkbox" name="interest" value={i} />
              <span>{i}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="f-message" label="Message" optional>
        <textarea id="f-message" name="message" rows={3} />
      </Field>

      {/* Honeypot: real users never see or fill this. */}
      <div aria-hidden="true" className={styles.hp}>
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className={styles.consent}>
        <input type="checkbox" name="consent" value="yes" required />
        <span>
          I consent to SFJ Business Solutions processing my details to schedule this meeting and follow up with me, in line
          with the Digital Personal Data Protection Act, 2023. See our{" "}
          <a href="/privacy-policy">Privacy Policy</a>. <span aria-hidden="true">*</span>
        </span>
      </label>

      {status === "error" && (
        <p className={styles.formError} role="alert">
          {error}
        </p>
      )}

      <button type="submit" className={styles.btnPrimary} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request a meeting"}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  optional,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      {children}
    </div>
  );
}
