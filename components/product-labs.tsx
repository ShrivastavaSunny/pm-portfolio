"use client";

import { useMemo, useState } from "react";
import { calculateBinaryMetrics, estimateMonthlyCost, rankByRice } from "@/lib/metrics";
import type { PrioritizationOption } from "@/lib/metrics";
import { simulatedShipments } from "@/lib/portfolio";

export function ProductDemos() {
  const [shipmentId, setShipmentId] = useState(simulatedShipments[0].id);
  const [ocrQueued, setOcrQueued] = useState(false);
  const [exceptionApproved, setExceptionApproved] = useState(false);
  const [exception, setException] = useState("Address clarification");
  const shipment = simulatedShipments.find((item) => item.id === shipmentId) ?? simulatedShipments[0];
  const recommendations: Record<string, string> = {
    "Address clarification": "Route to the operations queue for human review before another delivery attempt.",
    "Hub delay": "Check the latest hub scan and confirm the next dispatch window with the local team.",
    "Unreadable label": "Request a fresh scan or manual waybill check; do not infer missing shipment data.",
  };

  return (
    <div className="demo-grid">
      <article className="demo-card">
        <p className="thesis-index">SIMULATION / 01 · SYNTHETIC SHIPMENT DATA</p>
        <h3>Logistics AI co-pilot</h3>
        <p>Explore a sample shipment summary and a safe next step. This prototype does not call an AI service.</p>
        <label className="demo-control">Sample shipment
          <select onChange={(event) => setShipmentId(event.target.value)} value={shipmentId}>
            {simulatedShipments.map((item) => <option key={item.id} value={item.id}>{item.id}</option>)}
          </select>
        </label>
        <div className="demo-output" aria-live="polite">
          <span>{shipment.status}</span>
          <p><b>Latest event</b>{shipment.event}</p>
          <p><b>Suggested next step · human review</b>{shipment.action}</p>
        </div>
        <small>Measures to evaluate: answer accuracy, groundedness, query resolution, latency, escalation and cost.</small>
      </article>

      <article className="demo-card">
        <p className="thesis-index">SIMULATION / 02 · SYNTHETIC WAYBILL</p>
        <h3>Waybill OCR review</h3>
        <p>Review sample field extractions with confidence values and explicit human approval.</p>
        <div className="ocr-preview" role="img" aria-label="Illustrative synthetic waybill preview">
          <span>WAYBILL · SAMPLE ONLY</span><strong>DLV-78106</strong><span>DESTINATION · GURGAON</span>
        </div>
        <dl className="extraction-list">
          <div><dt>Tracking ID</dt><dd>DLV-78106 <b>99%</b></dd></div>
          <div><dt>Destination</dt><dd>Gurgaon <b>93%</b></dd></div>
          <div><dt>Address line</dt><dd>Review required <b>62%</b></dd></div>
        </dl>
        <button className="text-action" onClick={() => setOcrQueued((value) => !value)} type="button">
        {ocrQueued ? "Reset review state" : "Send low-confidence field to human review"} <span>↗</span>
        </button>
        <p aria-live="polite" className="demo-status">{ocrQueued ? "Simulation: address field is queued for human review." : "No field is accepted automatically."}</p>
      </article>

      <article className="demo-card">
        <p className="thesis-index">SIMULATION / 03 · RULE-BASED EXAMPLE</p>
        <h3>Exception management</h3>
        <p>See a transparent recommendation for a sample operational exception.</p>
        <label className="demo-control">Exception type
          <select onChange={(event) => { setException(event.target.value); setExceptionApproved(false); }} value={exception}>
            <option>Address clarification</option><option>Hub delay</option><option>Unreadable label</option>
          </select>
        </label>
        <div className="demo-output">
          <span>Illustrative priority · review with operations</span>
          <p><b>Recommendation</b>{recommendations[exception]}</p>
        </div>
        <button className="text-action" onClick={() => setExceptionApproved((value) => !value)} type="button">
          {exceptionApproved ? "Human review recorded · reset" : "Simulate human approval"}
        </button>
        <small>Concept only: no classifier, shipment API, or production workflow is connected.</small>
      </article>
    </div>
  );
}

const initialPriorities: PrioritizationOption[] = [
  { id: "tracking", name: "Shipment tracking improvements", reach: 1200, impact: 2, confidence: 80, effort: 3, moscow: "Must" },
  { id: "summaries", name: "AI exception summaries", reach: 800, impact: 2, confidence: 60, effort: 4, moscow: "Should" },
  { id: "ocr", name: "OCR automation", reach: 400, impact: 3, confidence: 50, effort: 5, moscow: "Could" },
  { id: "reporting", name: "Operational reporting", reach: 1500, impact: 1, confidence: 70, effort: 2, moscow: "Should" },
];

type PrioritizationFramework = "rice" | "moscow" | "impact-effort";
const moscowOptions = ["Must", "Should", "Could", "Won't"] as const;

function isMoscowPriority(value: string): value is PrioritizationOption["moscow"] {
  return moscowOptions.some((option) => option === value);
}

export function PrioritizationSimulator() {
  const [initiatives, setInitiatives] = useState(initialPriorities);
  const [framework, setFramework] = useState<PrioritizationFramework>("rice");
  const sorted = useMemo(() => {
    if (framework === "rice") return rankByRice(initiatives);
    if (framework === "moscow") {
      const priority = { Must: 0, Should: 1, Could: 2, "Won't": 3 };
      return initiatives.slice().sort((a, b) => priority[a.moscow] - priority[b.moscow]);
    }
    return initiatives.slice().sort((a, b) => (b.impact / b.effort) - (a.impact / a.effort));
  }, [framework, initiatives]);

  const update = (id: string, patch: Partial<PrioritizationOption>) => {
    setInitiatives((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item));
  };

  const scoreText = (item: PrioritizationOption, rank: number) => {
    if (framework === "rice") {
      const score = rankByRice([item])[0].score;
      return score === null ? "Check inputs" : score.toLocaleString(undefined, { maximumFractionDigits: 1 });
    }
    if (framework === "moscow") return item.moscow;
    const ratio = item.effort <= 0 ? null : item.impact / item.effort;
    if (ratio === null) return "Check effort";
    if (item.impact >= 2 && item.effort <= 2) return "Quick win";
    if (item.impact >= 2) return "Major bet";
    return item.effort <= 2 ? "Fill-in" : `Rank ${rank}`;
  };

  return (
    <div className="priority-simulator">
      <div className="priority-heading">
        <div><p className="thesis-index">SIMULATED ASSUMPTIONS · NOT A DELIVERY ROADMAP</p><h3>Compare four product opportunities</h3></div>
        <div className="architecture-tabs" role="group" aria-label="Select prioritization framework">
          <button aria-pressed={framework === "rice"} onClick={() => setFramework("rice")} type="button">RICE</button>
          <button aria-pressed={framework === "moscow"} onClick={() => setFramework("moscow")} type="button">MoSCoW</button>
          <button aria-pressed={framework === "impact-effort"} onClick={() => setFramework("impact-effort")} type="button">Impact vs effort</button>
        </div>
      </div>
      <div className="priority-table-wrap">
        <table className="priority-table">
          <thead><tr><th>Rank / initiative</th><th>Reach</th><th>Impact</th><th>Confidence %</th><th>Effort</th><th>MoSCoW</th><th>{framework === "rice" ? "RICE score" : "Signal"}</th></tr></thead>
          <tbody>
            {sorted.map((item, index) => (
              <tr key={item.id}>
                <th scope="row"><span>{String(index + 1).padStart(2, "0")}</span>{item.name}</th>
                <td><input aria-label={`${item.name} reach`} min="0" onChange={(e) => update(item.id, { reach: Number(e.target.value) })} type="number" value={item.reach} /></td>
                <td><input aria-label={`${item.name} impact`} min="0" onChange={(e) => update(item.id, { impact: Number(e.target.value) })} step="0.25" type="number" value={item.impact} /></td>
                <td><input aria-label={`${item.name} confidence`} max="100" min="0" onChange={(e) => update(item.id, { confidence: Number(e.target.value) })} type="number" value={item.confidence} /></td>
                <td><input aria-label={`${item.name} effort`} min="0.1" onChange={(e) => update(item.id, { effort: Number(e.target.value) })} step="0.1" type="number" value={item.effort} /></td>
                <td>
                  <select aria-label={`${item.name} MoSCoW priority`} onChange={(e) => {
                    if (isMoscowPriority(e.currentTarget.value)) update(item.id, { moscow: e.currentTarget.value });
                  }} value={item.moscow}>
                    <option>Must</option><option>Should</option><option>Could</option><option>Won&apos;t</option>
                  </select>
                </td>
                <td className="priority-score">{scoreText(item, index + 1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="priority-assumptions">
        RICE = (reach × impact × confidence) ÷ effort. Confidence is entered as a percentage; adjust every assumption to recalculate the rank.
        MoSCoW categories and impact/effort labels are discussion aids, not a substitute for user evidence or feasibility review.
      </p>
    </div>
  );
}

const architecture = {
  copilot: {
    title: "Logistics AI co-pilot",
    components: [
      ["User interface", "Ask a shipment or process question; show source context and status."],
      ["API & identity", "Authorize a request and scope it to the user's permitted logistics data."],
      ["Retrieval", "Retrieve relevant shipment events and approved operational guidance."],
      ["LLM orchestration", "Compose an answer grounded in retrieved context; abstain when evidence is weak."],
      ["Validation & review", "Check the response and route uncertain or consequential actions to a person."],
    ],
  },
  ocr: {
    title: "OCR waybill automation",
    components: [
      ["Document intake", "Accept a synthetic sample document with privacy and file checks."],
      ["OCR processing", "Extract text and candidate fields from the uploaded document."],
      ["Confidence scoring", "Expose field-level confidence and flag uncertain values."],
      ["Validation service", "Apply format and cross-field checks without silently fixing ambiguity."],
      ["Human review", "Approve corrections before any structured record is accepted."],
    ],
  },
  exceptions: {
    title: "AI exception management",
    components: [
      ["Event ingestion", "Receive shipment events and preserve their source and timestamp."],
      ["Feature & classification", "Estimate an exception category from authorized, relevant signals."],
      ["Risk scoring", "Make confidence and false-positive trade-offs visible to operators."],
      ["Recommendation workflow", "Suggest a next step with an explanation and evidence."],
      ["Human approval", "Keep operational decisions with the responsible team."],
    ],
  },
} as const;

type ArchitectureKey = keyof typeof architecture;

export function ArchitectureExplorer() {
  const [selectedMap, setSelectedMap] = useState<ArchitectureKey>("copilot");
  const [selectedComponent, setSelectedComponent] = useState<string>(architecture.copilot.components[0][0]);
  const current = architecture[selectedMap];
  const detail = current.components.find(([name]) => name === selectedComponent)?.[1] ?? current.components[0][1];

  const chooseMap = (key: ArchitectureKey) => {
    setSelectedMap(key);
    setSelectedComponent(architecture[key].components[0][0]);
  };

  return (
    <div className="architecture-panel">
      <div className="architecture-tabs" role="group" aria-label="Select conceptual architecture">
        {(Object.keys(architecture) as ArchitectureKey[]).map((key) => (
          <button aria-pressed={selectedMap === key} key={key} onClick={() => chooseMap(key)} type="button">
            {architecture[key].title}
          </button>
        ))}
      </div>
      <h3>{current.title}</h3>
      <div className="architecture-flow">
        {current.components.map(([name], index) => (
          <button
            aria-pressed={selectedComponent === name}
            className="architecture-node"
            key={name}
            onClick={() => setSelectedComponent(name)}
            type="button"
          >
            <span>{String(index + 1).padStart(2, "0")}</span>{name}
          </button>
        ))}
      </div>
      <p className="architecture-detail" aria-live="polite"><b>{selectedComponent}</b>{detail}</p>
      <small>Conceptual architecture only. Integration, privacy, latency, cost and human-review trade-offs require validation.</small>
    </div>
  );
}

const funnelData = {
  acquisition: [
    ["Acquisition", 100, "1,000 sample visits"],
    ["Activation", 62, "620 sample sign-ups"],
    ["Retention", 38, "380 sample return users"],
    ["Referral", 17, "170 sample referrals"],
    ["Revenue", 9, "90 sample conversions"],
  ],
  retention: [
    ["Week 1", 100, "100% illustrative cohort"],
    ["Week 2", 58, "58% illustrative retention"],
    ["Week 3", 42, "42% illustrative retention"],
    ["Week 4", 31, "31% illustrative retention"],
  ],
  adoption: [
    ["Feature discovery", 76, "76% illustrative exposure"],
    ["First meaningful use", 49, "49% illustrative activation"],
    ["Repeat use", 33, "33% illustrative repeat adoption"],
    ["Successful outcome", 24, "24% illustrative task completion"],
  ],
};

export function MetricsLab() {
  const [view, setView] = useState<keyof typeof funnelData>("acquisition");
  return (
    <div className="metrics-lab">
      <div className="metrics-lab-intro">
        <p className="thesis-index">SIMULATED EXAMPLE · NOT COMPANY DATA</p>
        <h3>Outcome → North Star → supporting signals</h3>
        <p>Example North Star: successful shipment exception resolution. Pair outcome measures with speed, quality and trust guardrails.</p>
        <div className="kpi-branches">
          <div><b>Speed</b><span>Time to resolution</span><span>Time to first action</span></div>
          <div><b>Quality</b><span>Successful resolution</span><span>Reopen / escalation rate</span></div>
          <div><b>Trust</b><span>Human override rate</span><span>Recommendation acceptance</span></div>
        </div>
      </div>
      <div className="funnel-panel">
        <div className="architecture-tabs" role="group" aria-label="Select illustrative product metrics">
          <button aria-pressed={view === "acquisition"} onClick={() => setView("acquisition")} type="button">AARRR funnel</button>
          <button aria-pressed={view === "retention"} onClick={() => setView("retention")} type="button">Retention</button>
          <button aria-pressed={view === "adoption"} onClick={() => setView("adoption")} type="button">Adoption</button>
        </div>
        <div className="funnel-bars">
          {funnelData[view].map(([label, percent, note]) => (
            <div className="funnel-row" key={label}>
              <div><b>{label}</b><span>{note}</span></div>
              <div aria-label={`${label} illustrative value ${percent}%`} className="funnel-track">
                <i style={{ width: `${percent}%` }} />
              </div>
            </div>
          ))}
        </div>
        <small>Example values are synthetic. Real definitions, cohorts, baselines and targets must be agreed with users and data owners.</small>
      </div>
    </div>
  );
}

export function AdvancedPlayground() {
  const [users, setUsers] = useState(1000);
  const [queries, setQueries] = useState(20);
  const [inputTokens, setInputTokens] = useState(700);
  const [outputTokens, setOutputTokens] = useState(250);
  const [inputPrice, setInputPrice] = useState(0.5);
  const [outputPrice, setOutputPrice] = useState(1.5);
  const [controlRate, setControlRate] = useState(4.2);
  const [experimentRate, setExperimentRate] = useState(5.1);
  const [ragStep, setRagStep] = useState(0);
  const [safetyCase, setSafetyCase] = useState("Low confidence answer");

  const monthlyCost = useMemo(() => estimateMonthlyCost({
    users,
    queriesPerUser: queries,
    inputTokens,
    outputTokens,
    inputPricePerMillion: inputPrice,
    outputPricePerMillion: outputPrice,
  }), [users, queries, inputTokens, outputTokens, inputPrice, outputPrice]);
  const evaluation = calculateBinaryMetrics({
    truePositive: 72,
    falsePositive: 8,
    falseNegative: 12,
    trueNegative: 108,
  });
  const experimentLift = controlRate === 0
    ? null
    : ((experimentRate - controlRate) / controlRate) * 100;

  const ragSteps = [
    ["Ingest", "Load only approved source documents and retain provenance."],
    ["Chunk & embed", "Split content and create searchable representations."],
    ["Retrieve", "Fetch relevant evidence and check permissions."],
    ["Generate", "Compose a response constrained to retrieved context."],
    ["Evaluate", "Measure groundedness, quality, safety, escalation and cost."],
  ];

  return (
    <div className="advanced-grid">
      <article className="advanced-card">
        <p className="thesis-index">ILLUSTRATIVE PRICING · ENTER YOUR OWN ASSUMPTIONS</p>
        <h3>LLM cost calculator</h3>
        <div className="compact-input-grid">
          <label>Monthly users<input min="0" onChange={(e) => setUsers(Number(e.target.value))} type="number" value={users} /></label>
          <label>Queries / user<input min="0" onChange={(e) => setQueries(Number(e.target.value))} type="number" value={queries} /></label>
          <label>Input tokens / query<input min="0" onChange={(e) => setInputTokens(Number(e.target.value))} type="number" value={inputTokens} /></label>
          <label>Output tokens / query<input min="0" onChange={(e) => setOutputTokens(Number(e.target.value))} type="number" value={outputTokens} /></label>
          <label>Input price / 1M tokens ($)<input min="0" onChange={(e) => setInputPrice(Number(e.target.value))} step="0.01" type="number" value={inputPrice} /></label>
          <label>Output price / 1M tokens ($)<input min="0" onChange={(e) => setOutputPrice(Number(e.target.value))} step="0.01" type="number" value={outputPrice} /></label>
        </div>
        <output className="cost-output" aria-live="polite">
          {monthlyCost === null ? "Enter non-negative values." : `Estimated monthly inference cost: $${monthlyCost.toFixed(2)}`}
        </output>
        <small>Not a quote. Pricing, retries, caching, tools, hosting and taxes are excluded; verify current vendor rates.</small>
      </article>

      <article className="advanced-card">
        <p className="thesis-index">SIMULATED CLASSIFICATION · NOT MODEL RESULTS</p>
        <h3>AI model evaluation</h3>
        <div className="confusion-matrix" aria-label="Illustrative confusion matrix">
          <span>Actual / predicted</span><b>Positive</b><b>Negative</b>
          <b>Positive</b><span>TP 72</span><span>FN 12</span>
          <b>Negative</b><span>FP 8</span><span>TN 108</span>
        </div>
        <div className="evaluation-metrics">
          <span>Accuracy <b>{((evaluation?.accuracy ?? 0) * 100).toFixed(1)}%</b></span>
          <span>Precision <b>{((evaluation?.precision ?? 0) * 100).toFixed(1)}%</b></span>
          <span>Recall <b>{((evaluation?.recall ?? 0) * 100).toFixed(1)}%</b></span>
          <span>F1 <b>{((evaluation?.f1 ?? 0) * 100).toFixed(1)}%</b></span>
          <span>Hallucination rate <b>4% · example</b></span>
          <span>Groundedness <b>92% · example</b></span>
        </div>
        <p>Also evaluate groundedness, hallucination rate, robustness, subgroup performance, latency and human escalation on a representative dataset.</p>
      </article>

      <article className="advanced-card">
        <p className="thesis-index">RAG PIPELINE · CONCEPTUAL</p>
        <h3>Retrieval explorer</h3>
        <div className="rag-steps">
          {ragSteps.map(([title], index) => (
            <button aria-pressed={ragStep === index} key={title} onClick={() => setRagStep(index)} type="button">
              <span>{String(index + 1).padStart(2, "0")}</span>{title}
            </button>
          ))}
        </div>
        <p className="architecture-detail" aria-live="polite"><b>{ragSteps[ragStep][0]}</b>{ragSteps[ragStep][1]}</p>
        <small>Production design must address retrieval quality, access controls, retention and prompt-injection threats.</small>
      </article>

      <article className="advanced-card">
        <p className="thesis-index">GUARDRAIL CHECK · CONCEPTUAL</p>
        <h3>AI safety dashboard</h3>
        <label className="demo-control">Scenario
          <select onChange={(event) => setSafetyCase(event.target.value)} value={safetyCase}>
            <option>Low confidence answer</option><option>Missing source context</option><option>Potentially sensitive data</option>
          </select>
        </label>
        <ul className="safety-controls">
          <li>Access-scoped retrieval</li><li>Source citations and groundedness checks</li>
          <li>Output validation and monitoring</li><li>Human escalation for uncertain or sensitive cases</li>
        </ul>
        <p className="demo-output">
          {safetyCase === "Low confidence answer" && "Escalate to a human; do not present a confident recommendation."}
          {safetyCase === "Missing source context" && "Ask for clarification or abstain; do not invent missing shipment facts."}
          {safetyCase === "Potentially sensitive data" && "Block unauthorized disclosure and follow the approved privacy process."}
        </p>
      </article>

      <article className="advanced-card">
        <p className="thesis-index">BUILD VS BUY · DISCUSSION FRAMEWORK</p>
        <h3>Compare the trade-offs</h3>
        <div className="tradeoff-table" role="table" aria-label="Build versus buy comparison">
          <div role="row"><b role="columnheader">Dimension</b><b role="columnheader">Build</b><b role="columnheader">Buy</b></div>
          <div role="row"><span>Time to market</span><span>More control; longer delivery</span><span>Potentially faster; integration needed</span></div>
          <div role="row"><span>Customization</span><span>High, with ongoing ownership</span><span>Bound by provider capabilities</span></div>
          <div role="row"><span>Maintenance</span><span>Owned by the team</span><span>Shared with vendor, not eliminated</span></div>
          <div role="row"><span>Dependency</span><span>Internal expertise and capacity</span><span>Vendor terms, roadmap and portability</span></div>
        </div>
        <small>Qualitative prompts, not a financial or sourcing recommendation. Validate costs and constraints with stakeholders.</small>
      </article>

      <article className="advanced-card">
        <p className="thesis-index">EXPERIMENT SIMULATOR · SYNTHETIC INPUTS</p>
        <h3>Test a product hypothesis</h3>
        <p>Hypothesis: clearer exception guidance increases successful resolution. Enter example conversion rates to calculate directional lift.</p>
        <div className="compact-input-grid">
          <label>Control rate (%)<input max="100" min="0" onChange={(e) => setControlRate(Number(e.target.value))} step="0.1" type="number" value={controlRate} /></label>
          <label>Experiment rate (%)<input max="100" min="0" onChange={(e) => setExperimentRate(Number(e.target.value))} step="0.1" type="number" value={experimentRate} /></label>
        </div>
        <output className="cost-output" aria-live="polite">
          {experimentLift === null ? "Add a non-zero control rate to calculate relative lift." : `Illustrative relative lift: ${experimentLift.toFixed(1)}%`}
        </output>
        <small>No sample size, uncertainty, or statistical significance is inferred from these example inputs.</small>
      </article>
    </div>
  );
}
