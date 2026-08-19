import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

import { ROMY_FILES } from "../romy-files.js";
import romyMark from "./romy-mark.svg";
import styles from "./simple.css";

const productAreas = [
  {
    id: "operations",
    label: "Operations",
    tone: "blue",
    title: "The business stays connected while you build.",
    description:
      "Romy keeps the work, money, meetings, relationships and company knowledge in one operating picture.",
    context: "Goals · work · relationships · cash · decisions",
    capabilities: [
      "CRM, follow-ups and company enrichment",
      "Meeting preparation and synthesis",
      "Projects, tasks and resurfacing",
      "Invoices, expenses, runway and close",
      "Knowledge organisation and Notion sync",
      "Daily priorities and dashboard summaries",
    ],
  },
  {
    id: "strategy",
    label: "Strategy",
    tone: "violet",
    title: "The method becomes a plan the product can use.",
    description:
      "Romy combines the strategy corpus with the live company picture before it recommends where to focus.",
    context: "Product · user evidence · market · goals · strategy corpus",
    capabilities: [
      "Onboarding, diagnosis and synthesis",
      "ICP, positioning and articulation",
      "Offer, pricing and commercial checks",
      "Market and competitor research",
      "Quarterly refresh and strategy updates",
      "Scoped Monday actions and next steps",
    ],
  },
  {
    id: "signals",
    label: "Signals",
    tone: "pink",
    title: "Outside movement becomes usable evidence.",
    description:
      "Romy watches for commercially useful changes, works out what deserves attention and carries the reason forward.",
    context: "Source · timing · commercial fit · why it matters",
    capabilities: [
      "Relevant conversations and market changes",
      "Competitor and market-neighbour monitoring",
      "Company enrichment and sentiment",
      "Signal scoring and triage",
      "Promotion into CRM and prepared work",
      "A record of the source behind each move",
    ],
  },
  {
    id: "distribution",
    label: "Distribution",
    tone: "coral",
    title: "The strategy turns into work in your voice.",
    description:
      "Romy prepares the content, replies and outreach needed to move the plan forward, then waits.",
    context: "Voice · channel · relationship history · approved work",
    capabilities: [
      "Content planning and generation",
      "LinkedIn, X and email drafts",
      "Cold outreach and Reddit replies",
      "GEO and SEO review",
      "Founder voice and tone guidance",
      "Approval before anything external happens",
    ],
  },
];

function getInventory(files) {
  const agents = files.filter((file) => file.path.startsWith(".claude/agents/")).length;
  const skills = files.filter((file) => file.path.startsWith(".claude/skills/")).length;
  const connectorsFile = files.find((file) => file.path === ".mcp.json");
  const settingsFile = files.find((file) => file.path === ".claude/settings.json");
  const schedulers = files.filter((file) => file.path.startsWith(".github/workflows/")).length;

  let connectors = 0;
  let hooks = 0;

  try {
    connectors = Object.keys(JSON.parse(connectorsFile?.content || "{}").mcpServers || {}).length;
  } catch {
    connectors = 0;
  }

  try {
    const hookGroups = Object.values(JSON.parse(settingsFile?.content || "{}").hooks || {});
    hooks = hookGroups.reduce((total, group) => total + group.length, 0);
  } catch {
    hooks = 0;
  }

  return { agents, skills, connectors, hooks, schedulers };
}

function Arrow({ direction = "right" }) {
  return (
    <svg className={`arrow arrow-${direction}`} viewBox="0 0 48 18" aria-hidden="true">
      <path d="M1 9h43" />
      <path d="m38 3 6 6-6 6" />
    </svg>
  );
}

function RomyWordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="Romy ecosystem overview">
      <img src={romyMark} alt="" />
      <span>Romy<span className="wordmark-dot">.</span></span>
    </a>
  );
}

function SystemView() {
  return (
    <section className="system-section" id="system" aria-labelledby="system-heading">
      <div className="section-heading">
        <h2 id="system-heading">What the system holds together.</h2>
        <p>
          The method, the live business and the result of every approved move stay connected.
          Romy has the context for the next piece of work.
        </p>
      </div>

      <div className="system-map" aria-label="How Romy turns method and live company context into approved work and learning">
        <div className="knowledge-stack">
          <div className="map-label">What Romy knows</div>
          <article className="knowledge-panel method-panel">
            <div className="panel-state">Pre-loaded</div>
            <h3>The method</h3>
            <p>Commercial judgement, strategy corpus, frameworks, psychology and patterns.</p>
          </article>
          <article className="knowledge-panel context-panel">
            <div className="panel-state">Live</div>
            <h3>The context</h3>
            <p>Product, user evidence, voice, goals, work, relationships and cash.</p>
          </article>
          <article className="knowledge-panel record-panel">
            <div className="panel-state">Compounding</div>
            <h3>The record</h3>
            <p>What you approved, edited, rejected and tried, followed by what happened.</p>
          </article>
        </div>

        <div className="map-arrow map-arrow-in"><Arrow /></div>

        <article className="romy-core">
          <div className="core-mark"><img src={romyMark} alt="" /></div>
          <div className="map-label">What Romy does</div>
          <h3>Reads the whole picture.</h3>
          <p>Diagnoses, sequences and scopes the work across the business.</p>
          <div className="core-areas" aria-label="Romy product areas">
            {productAreas.map((area) => (
              <span key={area.id} className={`area-chip area-${area.tone}`}>{area.label}</span>
            ))}
          </div>
        </article>

        <div className="map-arrow map-arrow-out"><Arrow /></div>

        <div className="decision-stack">
          <div className="map-label">What you decide</div>
          <article className="decision-panel">
            <h3>Approve, edit or reject.</h3>
            <div className="decision-actions" aria-label="Available decisions">
              <span>Approve</span>
              <span>Edit</span>
              <span>Reject</span>
            </div>
            <p>Nothing sends without you.</p>
          </article>
          <article className="outcome-panel">
            <span className="outcome-kicker">Action tried</span>
            <h3>Outcome recorded</h3>
            <p>The conditions and the result feed the record.</p>
          </article>
        </div>

        <div className="feedback-loop" aria-hidden="true">
          <span>Company context and outcome data compound</span>
          <Arrow direction="left" />
        </div>
      </div>
    </section>
  );
}

function ProductAreas() {
  const [activeId, setActiveId] = useState(productAreas[0].id);
  const activeIndex = productAreas.findIndex((area) => area.id === activeId);
  const activeArea = productAreas[activeIndex];

  function handleTabKeyDown(event) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();

    let nextIndex = activeIndex;
    if (event.key === 'ArrowRight') nextIndex = (activeIndex + 1) % productAreas.length;
    if (event.key === 'ArrowLeft') nextIndex = (activeIndex - 1 + productAreas.length) % productAreas.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = productAreas.length - 1;

    setActiveId(productAreas[nextIndex].id);
    requestAnimationFrame(() => document.getElementById(`area-tab-${productAreas[nextIndex].id}`)?.focus());
  }

  return (
    <section className="areas-section" id="areas" aria-labelledby="areas-heading">
      <div className="section-heading areas-heading">
        <h2 id="areas-heading">Four product areas. One shared context.</h2>
        <p>
          Each area can do its own job. The advantage comes from all four reading the same
          company picture and outcome record.
        </p>
      </div>

      <div className="area-tabs" role="tablist" aria-label="Romy product areas" onKeyDown={handleTabKeyDown}>
        {productAreas.map((area) => (
          <button
            key={area.id}
            id={`area-tab-${area.id}`}
            type="button"
            role="tab"
            aria-selected={activeId === area.id}
            aria-controls={`area-panel-${area.id}`}
            tabIndex={activeId === area.id ? 0 : -1}
            className={activeId === area.id ? `active tone-${area.tone}` : ''}
            onClick={() => setActiveId(area.id)}
          >
            {area.label}
          </button>
        ))}
      </div>

      <article
        className={`area-panel tone-${activeArea.tone}`}
        id={`area-panel-${activeArea.id}`}
        role="tabpanel"
        aria-labelledby={`area-tab-${activeArea.id}`}
      >
        <div className="area-story">
          <span className="area-name">{activeArea.label}</span>
          <h3>{activeArea.title}</h3>
          <p>{activeArea.description}</p>
          <div className="context-receipt">
            <span>Context carried with it</span>
            <strong>{activeArea.context}</strong>
          </div>
        </div>
        <ul className="capability-list">
          {activeArea.capabilities.map((capability) => (
            <li key={capability}>
              <span aria-hidden="true">
                <svg viewBox="0 0 16 16"><path d="m4 8 2.5 2.5L12 5" /></svg>
              </span>
              {capability}
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}

function App() {
  const inventory = useMemo(() => getInventory(ROMY_FILES), []);
  const metrics = [
    [inventory.agents, "agents"],
    [inventory.skills, "deterministic skills"],
    [inventory.connectors, "connectors"],
    [inventory.hooks, "safety hooks"],
    [inventory.schedulers, "scheduled runs"],
  ];

  return (
    <div className="page" id="top">
      <header className="site-header">
        <div className="nav-shell">
          <RomyWordmark />
          <nav aria-label="Ecosystem navigation">
            <a href="#system">System</a>
            <a href="#areas">Product areas</a>
            <a className="technical-link" href="./romy-ecosystem-technical.html">
              Technical map <span aria-hidden="true">→</span>
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="hero-kicker">The Romy ecosystem</p>
            <h1 id="hero-heading">One system around the <span>whole business.</span></h1>
            <p className="hero-lede">
              Romy keeps the method, live company context and outcome record together, then
              prepares the work across four product areas. Nothing sends without you.
            </p>
          </div>

          <div className="hero-network" aria-hidden="true">
            <div className="network-orbit orbit-one" />
            <div className="network-orbit orbit-two" />
            <div className="network-orbit orbit-three" />
            <div className="network-node node-method">Method</div>
            <div className="network-node node-context">Context</div>
            <div className="network-node node-record">Record</div>
            <div className="network-core"><img src={romyMark} alt="" /><span>Romy</span></div>
            <div className="network-node node-work">Prepared work</div>
            <div className="network-node node-result">Outcome</div>
          </div>
        </section>

        <div className="inventory-strip" aria-label="Current Romy ecosystem inventory">
          {metrics.map(([value, label]) => (
            <div className="inventory-item" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <SystemView />
        <ProductAreas />

        <section className="technical-cta" aria-labelledby="technical-heading">
          <div>
            <h2 id="technical-heading">Need the wiring diagram?</h2>
            <p>Every agent, skill, connector, hook and scheduled run is still available in the audit view.</p>
          </div>
          <a href="./romy-ecosystem-technical.html">Open the technical map <span aria-hidden="true">→</span></a>
        </section>
      </main>

      <footer>
        <RomyWordmark />
        <p>Current platform map · August 2026</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <>
    <style>{styles}</style>
    <App />
  </>,
);
