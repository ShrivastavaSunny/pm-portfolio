"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { achievements, profile } from "@/lib/portfolio";
import { withBasePath } from "@/lib/paths";

type RecruiterModeContextValue = {
  active: boolean;
  setActive: (active: boolean) => void;
};

const RecruiterModeContext = createContext<RecruiterModeContextValue>({
  active: false,
  setActive: () => undefined,
});

export function useRecruiterMode() {
  return useContext(RecruiterModeContext);
}

export function RecruiterModeProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [active, setActive] = useState(false);
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!active) return;

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("button, a[href]")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [active]);

  return (
    <RecruiterModeContext.Provider value={{ active, setActive }}>
      {children}
      {active && (
        <div
          className="recruiter-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActive(false);
          }}
        >
          <section
            aria-labelledby="recruiter-title"
            aria-modal="true"
            className="recruiter-dialog"
            ref={dialogRef}
            role="dialog"
          >
            <div className="recruiter-heading">
              <div>
                <p className="section-label">Recruiter mode · Quick profile</p>
                <h2 id="recruiter-title">{profile.name}</h2>
              </div>
              <button
                aria-label="Close recruiter mode"
                className="recruiter-close"
                onClick={() => setActive(false)}
                type="button"
              >
                ×
              </button>
            </div>
            <p className="recruiter-role">
              {profile.currentRole} · {profile.company} · {profile.experience}
            </p>
            <p>{profile.location} · Targeting AI/ML Product, Technical Product, and Associate PM roles</p>
            <div className="recruiter-achievements">
              {achievements.map((item) => (
                <article key={item.id}>
                  <strong>{item.id === "shipment-charge-tracking" ? item.value : `${item.value}%`}</strong>
                  <span>{item.label}</span>
                  <small>{item.context}</small>
                </article>
              ))}
            </div>
            <div className="recruiter-skills">
              <p><b>Technical:</b> Python, Java, AWS, Kafka, microservices, distributed systems, SQL</p>
              <p><b>AI/ML:</b> GenAI, OCR, Gemini and Claude familiarity; AI/ML product work shown as exploration</p>
            </div>
            <div className="recruiter-actions">
              <a className="button button-dark" href={withBasePath("/assets/resume.pdf")} rel="noopener" target="_blank">
                Download resume <span>↗</span>
              </a>
              <a className="button button-light" href={profile.linkedIn} rel="noopener noreferrer" target="_blank">
                LinkedIn <span>↗</span>
              </a>
              <a className="button button-quiet" href="#work" onClick={() => setActive(false)}>
                Product work <span>↓</span>
              </a>
              <a className="button button-quiet" href={`mailto:${profile.email}`}>
                Contact <span>↗</span>
              </a>
            </div>
            <p className="recruiter-disclaimer">
              Verified professional outcomes are separated from conceptual AI product work.
            </p>
          </section>
        </div>
      )}
    </RecruiterModeContext.Provider>
  );
}

export function RecruiterModeButton() {
  const { active, setActive } = useRecruiterMode();
  return (
    <button
      aria-expanded={active}
      aria-haspopup="dialog"
      className="recruiter-mode-button"
      onClick={() => setActive(true)}
      type="button"
    >
      Recruiter mode <span>↗</span>
    </button>
  );
}
