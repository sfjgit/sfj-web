"use client";

import { useState } from "react";
import styles from "../mhes.module.css";
import { track } from "../lib/track";
import { smoothScrollTo } from "../lib/gsap";

type Topic = { interest: string; title: string; body: string };

/**
 * Engage "pass" rows, repurposed: each row is a meeting topic. Clicking
 * "Discuss this" ticks the matching Interest checkbox in the form, then moves
 * the visitor to the form with the cursor in the Name field.
 */
export default function TopicRows({
  topics,
  formEnabled = true,
  contactEmail,
}: {
  topics: Topic[];
  /** false while the registration form is pending (see FORM_ENABLED in content.ts):
   *  each row then opens a pre-filled email instead of jumping to the form. */
  formEnabled?: boolean;
  contactEmail?: string;
}) {
  const [added, setAdded] = useState<string[]>([]);

  if (!formEnabled && contactEmail) {
    return (
      <ul className={styles.topics}>
        {topics.map((t, i) => (
          <li key={t.interest} className={styles.topicRow}>
            <h3 className={styles.topicTitle}>{t.title}</h3>
            <span className={styles.topicShape} aria-hidden="true">
              <span>{String(i + 1).padStart(2, "0")}</span>
            </span>
            <p className={styles.topicBody}>{t.body}</p>
            <a
              className={styles.topicBtn}
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(`MHES 2026, Stall 30: ${t.title}`)}&body=${encodeURIComponent(
                `Hello,\n\nI'd like to discuss "${t.title}" with the SFJ team at Stall 30, MHES 2026.\n\nName:\nInstitution:\nPreferred day and time:\n`
              )}`}
              onClick={() => track("hero_cta_click", { label: `topic_${t.interest}`, page: "mhes-2026" })}
            >
              Discuss this
              <span className={styles.srOnly}>: {t.title} (opens your email app)</span>
            </a>
          </li>
        ))}
      </ul>
    );
  }

  const add = (t: Topic) => {
    const box = document.querySelector<HTMLInputElement>(`input[name="interest"][value="${CSS.escape(t.interest)}"]`);
    if (box) box.checked = true;
    setAdded((a) => (a.includes(t.interest) ? a : [...a, t.interest]));
    track("hero_cta_click", { label: `topic_${t.interest}`, page: "mhes-2026" });
    const form = document.getElementById("meeting-form");
    const focusName = () => document.getElementById("f-name")?.focus({ preventScroll: true });
    // glide to the form, then put the cursor in Name (focusing mid-glide would
    // pop the phone keyboard while the page is still moving)
    if (form) smoothScrollTo(form, focusName);
    else focusName();
  };

  return (
    <ul className={styles.topics}>
      {topics.map((t, i) => {
        const on = added.includes(t.interest);
        return (
          <li key={t.interest} className={styles.topicRow}>
            <h3 className={styles.topicTitle}>{t.title}</h3>
            <span className={styles.topicShape} aria-hidden="true">
              <span>{String(i + 1).padStart(2, "0")}</span>
            </span>
            <p className={styles.topicBody}>{t.body}</p>
            <button type="button" className={styles.topicBtn} aria-pressed={on} onClick={() => add(t)}>
              {on ? "Added to your request ✓" : "Discuss this"}
              <span className={styles.srOnly}>: {t.title}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
