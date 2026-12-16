"use client";

import { useState } from "react";
import { certificates, independentProjects, professionalProjects } from "@/lib/portfolio";
import { withBasePath } from "@/lib/paths";

const conceptualDocs = [
  {
    title: "Logistics AI Co-Pilot · Product Brief",
    category: "Conceptual artifacts",
    description: "Independent concept: shipment questions, grounded operational guidance, human review and success measures.",
  },
  {
    title: "AI Evaluation & Safety Checklist",
    category: "Conceptual artifacts",
    description: "A browser preview of quality, groundedness, hallucination monitoring, privacy, escalation and cost considerations.",
  },
  {
    title: "Product Discovery & Journey Outline",
    category: "Conceptual artifacts",
    description: "An illustrative observe → frame → test → learn workflow, not an internal Delhivery artifact.",
  },
];

const categories = ["All", "Resume", "Certificates", "Professional work", "Independent projects", "Conceptual artifacts"];

export function DocumentationVault() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const matches = (title: string, type: string, description: string) => {
    const categoryMatches = category === "All" || category === type;
    const queryMatches = !normalizedQuery || `${title} ${type} ${description}`.toLowerCase().includes(normalizedQuery);
    return categoryMatches && queryMatches;
  };
  const anyMatches = [
    matches("Resume", "Resume", "Professional resume"),
    ...certificates.map((item) => matches(item.title, "Certificates", item.label)),
    ...professionalProjects.map((item) => matches(item.title, "Professional work", item.description)),
    ...independentProjects.map((item) => matches(item.name, "Independent projects", `${item.type} ${item.note} ${item.evidence ?? ""}`)),
    ...conceptualDocs.map((item) => matches(item.title, item.category, item.description)),
  ].some(Boolean);

  return (
    <div className="vault">
      <div className="vault-controls">
        <label className="vault-search">Search the library
          <input onChange={(event) => setQuery(event.target.value)} placeholder="Search titles and descriptions" value={query} />
        </label>
        <div aria-label="Filter library by category" className="vault-filters" role="group">
          {categories.map((item) => (
            <button aria-pressed={category === item} key={item} onClick={() => setCategory(item)} type="button">{item}</button>
          ))}
        </div>
      </div>

      <div className="vault-grid">
        {matches("Resume", "Resume", "Professional resume") && (
          <article className="vault-card">
            <span className="thesis-index">CAREER · PDF</span><h3>Professional resume</h3>
            <p>Current role, experience, skills and resume-listed outcomes.</p>
            <a className="text-action" href={withBasePath("/assets/resume.pdf")} rel="noopener" target="_blank">View or download resume ↗</a>
          </article>
        )}
        {certificates.map((item) => matches(item.title, "Certificates", item.label) && (
          <article className="vault-card" key={item.href}>
            <span className="thesis-index">CERTIFICATE · PDF</span><h3>{item.title}</h3>
            <p>{item.label}</p>
            <a className="text-action" href={withBasePath(item.href)} rel="noopener" target="_blank">View certificate ↗</a>
          </article>
        ))}
        {professionalProjects.map((item) => matches(item.title, "Professional work", item.description) && (
          <article className="vault-card" key={item.id}>
            <span className="thesis-index">PROFESSIONAL WORK · BROWSER PREVIEW</span><h3>{item.title}</h3>
            <p>{item.description}</p>
            <details className="vault-preview">
              <summary>Preview the case outline <span>＋</span></summary>
              <dl><dt>Problem</dt><dd>{item.problem}</dd><dt>Approach</dt><dd>{item.approach}</dd><dt>Outcome</dt><dd>{item.outcome}</dd></dl>
            </details>
          </article>
        ))}
        {independentProjects.map((item) => matches(item.name, "Independent projects", `${item.type} ${item.note} ${item.evidence ?? ""}`) && (
          <article className="vault-card" key={item.href}>
            <span className="thesis-index">INDEPENDENT PROJECT · EXTERNAL PREVIEW</span><h3>{item.name}</h3>
            <p>{item.type}. {item.note}</p>
            {item.evidence && (
              <details className="vault-preview">
                <summary>Research notes <span>＋</span></summary>
                <p>{item.evidence}</p>
              </details>
            )}
            <a className="text-action" href={item.href} rel="noopener noreferrer" target="_blank">Open project preview ↗</a>
          </article>
        ))}
        {conceptualDocs.map((item) => matches(item.title, item.category, item.description) && (
          <article className="vault-card" key={item.title}>
            <span className="thesis-index">INDEPENDENT CONCEPT · BROWSER PREVIEW</span><h3>{item.title}</h3>
            <p>{item.description}</p>
            <details className="vault-preview">
              <summary>Preview artifact outline <span>＋</span></summary>
              <ul><li>Problem and intended user</li><li>Proposed workflow and decision points</li><li>Success measures, assumptions and guardrails</li></ul>
              <p>This is an illustrative portfolio artifact, not a document from an employer or a deployed product.</p>
            </details>
          </article>
        ))}
      </div>
      {!anyMatches && <p className="vault-empty" role="status">No items match this search. Try another term or select “All”.</p>}
      <p className="vault-note">Professional work is summarized from resume-listed experience. Independent concepts and synthetic examples are labeled; no confidential company documents are included.</p>
    </div>
  );
}
