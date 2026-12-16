import { AdvancedPlayground, ArchitectureExplorer, MetricsLab, PrioritizationSimulator, ProductDemos } from "@/components/product-labs";
import { ContactForm, RiceCalculator } from "@/components/forms";
import { DocumentationVault } from "@/components/documentation-vault";
import { ImpactCounter } from "@/components/impact-counter";
import { withBasePath } from "@/lib/paths";
import { RecruiterModeButton, RecruiterModeProvider } from "@/components/recruiter-mode";
import { RevealObserver } from "@/components/reveal-observer";
import { SceneCanvas } from "@/components/scene-canvas";
import {
  achievements,
  career,
  independentProjects,
  professionalProjects,
  profile,
  technicalSkills,
} from "@/lib/portfolio";

const concepts = [
  {
    title: "Logistics AI co-pilot",
    description: "Natural-language access to shipment context and operational knowledge, with grounded summaries and human-approved next steps.",
    features: ["Shipment queries and exception summaries", "RAG-grounded process guidance", "Recommended actions with human review"],
    measure: "Answer accuracy · Grounded response rate · Time to resolve · Escalation rate",
    guardrail: "Show source context and make it easy to escalate when confidence is low.",
  },
  {
    title: "OCR waybill automation",
    description: "AI-assisted document processing to extract waybill fields, validate values and route uncertain cases for human review.",
    features: ["Document upload and text extraction", "Field identification with confidence scores", "Rules-based validation and correction queue"],
    measure: "Field extraction accuracy · Processing time · Human correction rate · Straight-through processing",
    guardrail: "Keep low-confidence fields reviewable; never silently accept uncertain extraction.",
  },
  {
    title: "AI exception management",
    description: "Classify, prioritize and support resolution of shipment exceptions while keeping operators in control.",
    features: ["Exception classification and risk scoring", "Root-cause signals and resolution suggestions", "Priority queues with human approval"],
    measure: "Precision/recall · Mean time to resolution · False-positive rate · Resolution success",
    guardrail: "Measure false positives and keep final operational decisions with the team.",
  },
];

const productStages = [
  ["Discover", "Understand operational needs through stakeholder and workflow input."],
  ["Define", "Frame the problem and identify the user, constraints and desired outcome."],
  ["Prioritize", "Compare impact, confidence, effort and feasibility before committing."],
  ["Design", "Map journeys, requirements, data needs and technical workflows."],
  ["Deliver", "Align Operations, Support and Engineering through iterative execution."],
  ["Measure", "Track outcomes, quality and guardrails; use evidence to decide what changes."],
];

export default function HomePage() {
  return (
    <RecruiterModeProvider>
      <div className="noise" aria-hidden="true" />
      <header aria-label="Primary navigation" className="nav shell">
        <a aria-label="Go to top" className="brand" href="#top">
          <span className="brand-mark">SR</span><span>Shashi Ranjan</span>
        </a>
        <nav aria-label="Sections" className="nav-links">
          <a href="#top">Home</a><a href="#about">About</a><a href="#experience">Journey</a>
          <a href="#work">Work</a><a href="#ai-lab">AI Lab</a><a href="#skills">Skills</a>
          <a href="#playground">Playground</a><a href="#documentation">Library</a><a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <RecruiterModeButton />
          <a className="nav-contact" href={withBasePath("/assets/resume.pdf")} rel="noopener" target="_blank">Resume <span>↗</span></a>
        </div>
      </header>

      <main id="top">
        <section aria-labelledby="hero-title" className="hero shell">
          <div className="hero-copy">
            <p className="eyebrow reveal"><span className="status-dot" /> {profile.name.toUpperCase()} · {profile.location.toUpperCase()}</p>
            <p className="role-kicker reveal">SOFTWARE ENGINEERING → AI/ML TECHNICAL PRODUCT MANAGEMENT</p>
            <h1 className="reveal" id="hero-title">
              Engineering depth.<span>Product thinking.</span><em>Building with AI.</em>
            </h1>
            <p className="hero-intro reveal">
              Building intelligent products. Solving real-world problems. Delivering business impact.
              I bring 5+ years building scalable logistics and supply-chain technology at Delhivery,
              and I’m moving toward AI/ML Technical Product Management.
            </p>
            <div className="hero-actions reveal">
              <a className="button button-dark" href="#work">Explore my work <span>↓</span></a>
              <a className="button button-light" href={withBasePath("/assets/resume.pdf")} rel="noopener" target="_blank">Download resume <span>↗</span></a>
              <a className="button button-quiet" href="#contact">Let’s connect <span>↘</span></a>
            </div>
          </div>
          <SceneCanvas />
        </section>

        <div aria-label="Areas of expertise" className="ticker">
          <div className="ticker-track">
            <span>Engineering depth</span><b>✦</b><span>Product thinking</span><b>✦</b>
            <span>AI innovation</span><b>✦</b><span>Operational impact</span><b>✦</b>
            <span>Systems thinking</span><b>✦</b><span>Engineering depth</span><b>✦</b>
            <span>Product thinking</span><b>✦</b><span>AI innovation</span><b>✦</b>
          </div>
        </div>

        <section aria-label="Product impact wall" className="impact shell" id="impact">
          <article className="impact-intro">
            <p className="section-label">01 / Product impact</p>
            <h2>Building where<br />technology meets<br /><em>real operations.</em></h2>
          </article>
          <div className="metric-grid">
            {achievements.map((item) => (
              <article className="metric" key={item.id}>
                <ImpactCounter suffix={item.id === "shipment-charge-tracking" ? "" : "%"} value={item.value} />
                <p>{item.label} · {item.context}</p>
                <small>{item.description}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="work-section shell" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div><p className="section-label">02 / Selected professional work</p><h2 id="work-title">Products shaped by<br /><em>the problem.</em></h2></div>
            <p className="section-note">From operational pain to measurable platform value.</p>
          </div>
          <div className="project-list">
            {professionalProjects.map((project, index) => (
              <article className={`project ${index === 0 ? "project-featured" : ""}`} key={project.id}>
                <div className="project-index">{String(index + 1).padStart(2, "0")}</div>
                <div className="project-content">
                  <p className="project-type">{project.type}</p><h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <details className="project-details">
                    <summary>Explore case study <span>＋</span></summary>
                    <dl>
                      <dt>Problem</dt><dd>{project.problem}</dd>
                      <dt>Approach</dt><dd>{project.approach}</dd>
                      <dt>My contribution</dt><dd>{project.contribution}</dd>
                      <dt>Outcome</dt><dd>{project.outcome}</dd>
                    </dl>
                  </details>
                </div>
                <div className="project-result"><span>Impact</span><strong>{project.metric}</strong><small>{project.metricLabel}</small></div>
              </article>
            ))}
          </div>
          <div className="independent-projects">
            <p className="section-label">Independent project previews</p>
            <div className="independent-project-grid">
              {independentProjects.map((project) => (
                <article className="independent-project-card" key={project.name}>
                  <span className="thesis-index">PROJECT PREVIEW · INDEPENDENT</span>
                  <h3>{project.name}</h3><p>{project.type}. {project.note}</p>
                  {project.evidence && (
                    <details className="project-details">
                      <summary>Research notes <span>＋</span></summary>
                      <dl><dt>Evidence & limits</dt><dd>{project.evidence}</dd></dl>
                    </details>
                  )}
                  <a className="text-action" href={project.href} rel="noopener noreferrer" target="_blank">Open live preview ↗</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="digital-twin-title" className="digital-twin shell">
          <div className="digital-twin-copy">
            <p className="section-label">03 / Logistics digital twin</p><h2 id="digital-twin-title">A workflow,<br /><em>seen in 3D.</em></h2>
            <p>An illustrative view of the sorting journey behind my logistics work. This is a conceptual visualization—not a production system screenshot.</p>
            <div className="twin-legend"><span><i /> Shipment flow</span><span><i /> Decision points</span></div>
          </div>
          <div aria-label="Illustrative isometric logistics flow from inbound parcels through sorting to route dispatch" className="warehouse-scene" role="img">
            <div className="warehouse-floor">
              <div className="flow-lane lane-one" /><div className="flow-lane lane-two" /><div className="flow-lane lane-three" />
              <div className="flow-node inbound"><span>01</span>INBOUND</div><div className="flow-node sort"><span>02</span>SORT</div>
              <div className="flow-node dispatch"><span>03</span>DISPATCH</div>
              <i className="parcel parcel-one" /><i className="parcel parcel-two" /><i className="parcel parcel-three" />
              <i className="flow-pulse pulse-one" /><i className="flow-pulse pulse-two" />
            </div>
          </div>
        </section>

        <section className="ai-theses shell" id="ai-lab" aria-labelledby="theses-title">
          <div className="section-heading">
            <div><p className="section-label">04 / AI/ML product lab · Conceptual</p><h2 id="theses-title">Exploring AI<br /><em>with a product lens.</em></h2></div>
            <p className="section-note">Independent concepts using synthetic examples; not represented as deployed products.</p>
          </div>
          <div className="thesis-grid">
            {concepts.map((concept, index) => (
              <article className={`thesis-card ${index === 1 ? "thesis-highlight" : ""}`} key={concept.title}>
                <span className="thesis-index">CONCEPT / {String(index + 1).padStart(2, "0")}</span>
                <div className="thesis-icon">{["⌁", "◉", "✳"][index]}</div><h3>{concept.title}</h3>
                <p>{concept.description}</p>
                <details className="concept-details">
                  <summary>Product outline <span>＋</span></summary>
                  <ul>{concept.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <strong>Success measures</strong><p>{concept.measure}</p>
                  <strong>Key guardrail</strong><p>{concept.guardrail}</p>
                </details>
                <div className="thesis-footer"><span>Concept · Human review</span><span>↗</span></div>
              </article>
            ))}
          </div>

          <div className="lab-subsection">
            <div className="section-heading compact-heading">
              <div><p className="section-label">Interactive demonstrations</p><h3>Try a synthetic workflow.</h3></div>
              <p className="section-note">No production data, live shipment lookup, external AI or OCR service is connected.</p>
            </div>
            <ProductDemos />
          </div>

          <div className="lab-subsection">
            <div className="section-heading compact-heading">
              <div><p className="section-label">AI product architecture explorer</p><h3>Follow the data and decision flow.</h3></div>
              <p className="section-note">Select a conceptual product and a component to inspect trade-offs.</p>
            </div>
            <ArchitectureExplorer />
          </div>
        </section>

        <section className="experience shell" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <div><p className="section-label">05 / Career journey</p><h2 id="experience-title">The journey<br /><em>so far.</em></h2></div>
            <p className="section-note">Experience and outcomes based on my professional history.</p>
          </div>
          <div className="timeline">
            {career.slice().reverse().map((role, index) => (
              <article className={`timeline-row ${index === 0 ? "timeline-current" : ""}`} key={role.title}>
                <div className="timeline-date"><span>{role.start}</span><small>{role.end}</small></div>
                <div className="timeline-body"><p className="timeline-company">{profile.company}</p><h3>{role.title}</h3><p className="timeline-location">{profile.location}</p><p>{role.summary}</p></div>
                <span className="timeline-arrow">↗</span>
              </article>
            ))}
          </div>
          <div className="target-role">
            <span className="target-role-label">CAREER DIRECTION · NEXT CHAPTER</span>
            <div className="target-role-route"><i /><b>AI/ML Technical Product Manager</b><i /></div>
            <p>Target role—not a current or previous job title.</p>
          </div>
          <div className="product-thinking">
            <p className="section-label">How I think as a product manager</p>
            <div className="thinking-grid">
              {productStages.map(([stage, detail], index) => (
                <article key={stage}><span>{String(index + 1).padStart(2, "0")}</span><h3>{stage}</h3><p>{detail}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="about shell" id="about" aria-labelledby="about-title">
          <div className="about-card">
            <p className="section-label">06 / About</p><h2 id="about-title">From engineering systems<br /><em>to intelligent products.</em></h2>
            <p className="about-lead">
              Senior Software Engineer with 5+ years building high-scale logistics and supply-chain
              technology at Delhivery. Experienced in requirement analysis, stakeholder management,
              workflow optimization, technical solution design and data-informed problem solving.
              Currently focused on transitioning into AI/ML Technical Product Management.
            </p>
            <div aria-label="Professional identity pillars" className="identity-pillars">
              <details className="pillar-card"><summary><span>01</span><b>Engineering foundation</b><i>＋</i></summary><p>Microservices, distributed systems, APIs and production-minded delivery.</p></details>
              <details className="pillar-card"><summary><span>02</span><b>Product thinking</b><i>＋</i></summary><p>Problem framing, requirements, prioritization and stakeholder alignment.</p></details>
              <details className="pillar-card"><summary><span>03</span><b>AI/ML exploration</b><i>＋</i></summary><p>GenAI, OCR and AI product evaluation concepts—shown as exploration, not shipped work.</p></details>
              <details className="pillar-card"><summary><span>04</span><b>Business impact</b><i>＋</i></summary><p>Operational outcomes measured in delay reduction, fewer manual tasks and improved accuracy.</p></details>
            </div>
            <div className="skill-groups">
              <div><h3>Product</h3><ul><li>Requirements &amp; user stories</li><li>Backlog management</li><li>Prioritization &amp; metrics</li><li>Stakeholder alignment</li></ul></div>
              <div><h3>Technology</h3><ul><li>Python &amp; SQL</li><li>Microservices &amp; APIs</li><li>AWS &amp; Kafka</li><li>Distributed systems</li></ul></div>
              <div><h3>Edge</h3><ul><li>Systems thinking</li><li>Root-cause analysis</li><li>Generative AI</li><li>Operational insight</li></ul></div>
            </div>
          </div>
        </section>

        <section className="capabilities shell" id="capabilities" aria-labelledby="capabilities-title">
          <div className="section-heading">
            <div><p className="section-label">07 / Product capabilities</p><h2 id="capabilities-title">A product lens<br /><em>with technical depth.</em></h2></div>
            <p className="section-note">Capabilities informed by my work, engineering background and current PM learning.</p>
          </div>
          <div className="capability-grid">
            <article className="capability-card"><span>01</span><h3>Strategy &amp; vision</h3><p>Problem identification, opportunity framing, product outcomes and roadmap thinking.</p></article>
            <article className="capability-card"><span>02</span><h3>Discovery</h3><p>Requirement gathering, workflow understanding, stakeholder input and problem framing.</p></article>
            <article className="capability-card"><span>03</span><h3>Execution</h3><p>User stories, backlog management, prioritization, Agile collaboration and delivery planning.</p></article>
            <article className="capability-card"><span>04</span><h3>Product analytics</h3><p>KPI tracking, operational measures, root-cause analysis and data-informed decisions.</p></article>
            <article className="capability-card"><span>05</span><h3>Technical PM</h3><p>Microservices, APIs, distributed systems, cloud services and engineering trade-offs.</p></article>
            <article className="capability-card"><span>06</span><h3>AI product exploration</h3><p>GenAI and OCR familiarity; exploring LLM, RAG and evaluation patterns for practical use cases.</p></article>
          </div>
          <div className="decision-flow" aria-label="Product decision flow">
            <p className="section-label">How I connect the dots</p>
            <div><span>Business problem</span><b>→</b><span>Signals &amp; data</span><b>→</b><span>Product insight</span><b>→</b><span>Decision</span><b>→</b><span>Delivery &amp; impact</span></div>
          </div>
        </section>

        <section className="skills-section shell" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <div><p className="section-label">08 / Technical ecosystem</p><h2 id="skills-title">Tools for the<br /><em>whole problem.</em></h2></div>
            <p className="section-note">Select a constellation to reveal its focus areas.</p>
          </div>
          <div className="skills-constellation">
            {technicalSkills.map((skill, index) => (
              <details className="skill-constellation" key={skill.title} open={index === 0}>
                <summary><span className="constellation-mark">{skill.icon}</span><b>{skill.title}</b><i>＋</i></summary>
                <p>{skill.items}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="education shell" id="education" aria-labelledby="education-title">
          <div className="section-heading"><div><p className="section-label">09 / Education &amp; learning</p><h2 id="education-title">Keep learning.<br /><em>Keep connecting.</em></h2></div></div>
          <div className="education-grid">
            <article className="education-card"><span className="education-year">JAN 2021</span><p className="timeline-company">Education</p><h3>Bachelor of Technology</h3><p>Computer Science &amp; Engineering</p><small>Lovely Professional University</small></article>
            <article className="education-card fellowship-card">
              <span className="education-year">COHORT 51</span><p className="timeline-company">NextLeap · Product Manager Fellowship</p><h3>Product management learning</h3>
              <ul>
                <li><span>Systems Thinking</span><time dateTime="2026-07-19">Jul 19, 2026</time></li>
                <li><span>User Research &amp; Problem Framing</span><time dateTime="2026-08-02">Aug 2, 2026</time></li>
                <li><span>Prioritisation, Metrics &amp; Growth</span><time dateTime="2026-08-16">Aug 16, 2026</time></li>
              </ul>
            </article>
          </div>
        </section>

        <section className="playground shell" id="playground" aria-labelledby="playground-title">
          <div className="section-heading">
            <div><p className="section-label">10 / Product metrics lab</p><h2 id="playground-title">Make the trade-off<br /><em>visible.</em></h2></div>
            <p className="section-note">A product playground with illustrative and synthetic examples—not company data.</p>
          </div>
          <div className="playground-grid">
            <RiceCalculator />
            <div className="kpi-tree">
              <span className="thesis-index">EXAMPLE FRAMEWORK / NOT A BUSINESS RESULT</span>
              <h3>Outcome → KPI tree</h3><p className="kpi-root">Improve shipment exception resolution</p>
              <div className="kpi-branches"><div><b>Speed</b><span>Time to resolution</span><span>Time to first action</span></div><div><b>Quality</b><span>Successful resolution</span><span>Reopen / escalation rate</span></div><div><b>Trust</b><span>Human override rate</span><span>Recommendation acceptance</span></div></div>
              <small>Example measurement structure. Baselines and targets would be set with users and operational data.</small>
            </div>
          </div>
          <div className="lab-subsection">
            <div className="section-heading compact-heading">
              <div><p className="section-label">Prioritization decision simulator</p><h3>Re-rank opportunities as assumptions change.</h3></div>
              <p className="section-note">RICE, MoSCoW and impact/effort views use synthetic examples.</p>
            </div>
            <PrioritizationSimulator />
          </div>
          <div className="lab-subsection"><div className="section-heading compact-heading"><div><p className="section-label">North Star &amp; product analytics</p><h3>Connect outcomes to product signals.</h3></div></div><MetricsLab /></div>
          <div className="lab-subsection">
            <div className="section-heading compact-heading"><div><p className="section-label">Advanced AI PM playground</p><h3>Explore evaluation, cost and guardrails.</h3></div><p className="section-note">Synthetic inputs only. No live model or external AI service.</p></div>
            <AdvancedPlayground />
          </div>
        </section>

        <section className="documentation shell" id="documentation" aria-labelledby="documentation-title">
          <div className="section-heading">
            <div><p className="section-label">11 / Product documentation vault</p><h2 id="documentation-title">Evidence, learning<br /><em>&amp; product artifacts.</em></h2></div>
            <p className="section-note">Search and filter professional summaries, independent concepts, project previews and certificates.</p>
          </div>
          <DocumentationVault />
        </section>

        <section className="resume-section shell" id="resume" aria-labelledby="resume-title">
          <div className="resume-card">
            <div><p className="section-label">12 / Resume</p><h2 id="resume-title">{profile.name}</h2><p>Software engineering experience · Transitioning toward AI/ML Technical Product Management</p></div>
            <div className="resume-actions">
              <a className="button button-dark" href={withBasePath("/assets/resume.pdf")} rel="noopener" target="_blank">View / download PDF <span>↗</span></a>
              <a href={profile.linkedIn} rel="noopener noreferrer" target="_blank">LinkedIn profile ↗</a>
            </div>
          </div>
        </section>

        <section className="contact shell" id="contact" aria-labelledby="contact-title">
          <p className="section-label">13 / Contact</p><h2 id="contact-title">Let’s build something<br /><em>intelligent.</em></h2>
          <p className="contact-intro">I’m interested in opportunities where technology, AI and product thinking come together to solve meaningful business problems.</p>
          <div className="contact-grid">
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><span>Email</span><b>{profile.email} ↗</b></a>
              <a href={`tel:${profile.phone.replaceAll(" ", "")}`}><span>Phone</span><b>{profile.phone} ↗</b></a>
              <a href={profile.linkedIn} rel="noopener noreferrer" target="_blank"><span>LinkedIn</span><b>linkedin.com/in/sranjan-s07 ↗</b></a>
              <p><span>Location</span><b>{profile.location}</b></p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer shell">
        <p>© 2026 {profile.name}</p>
        <div><a href={profile.linkedIn} rel="noopener noreferrer" target="_blank">LinkedIn ↗</a><a href={`mailto:${profile.email}`}>Email ↗</a><a href={withBasePath("/assets/resume.pdf")} rel="noopener" target="_blank">Resume ↗</a></div>
      </footer>
      <RevealObserver />
    </RecruiterModeProvider>
  );
}
