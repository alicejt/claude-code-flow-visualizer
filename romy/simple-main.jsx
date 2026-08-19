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

const graphGroups = [
  { id: 'operations', label: 'Operations', x: 690, y: 180, color: '#3b6ea5' },
  { id: 'strategy', label: 'Strategy', x: 310, y: 180, color: '#6a5fb8' },
  { id: 'signals', label: 'Signals', x: 310, y: 510, color: '#b5557c' },
  { id: 'distribution', label: 'Distribution', x: 690, y: 510, color: '#b4532a' },
];

const distributionCapabilityIds = new Set([
  'growth.articulation_synthesize',
  'growth.doc_iterate',
  'growth.doc_compose',
  'strategy_diagnosis.geo_check',
  'gtm_layer.strategy_drip',
  'gtm_layer.strategy_research_emails',
]);

const signalCapabilityIds = new Set([
  'growth.competitor_intel',
  'crm.signal_triage',
  'crm.company_enrichment',
  'gtm_layer.channel_collection',
  'gtm_layer.strategy_market_neighbor_poll',
  'crm_sentiment.conversation_sentiment',
  'growth.channel_discovery',
  'growth.moment_instantiate',
  'growth.niche_research',
  'growth.audience_research',
  'growth.competitor_research',
  'crm.signal_promote',
]);

function capabilityId(file, kind) {
  const parts = file.path.split('/');
  return kind === 'agent'
    ? parts.at(-1).replace(/\.md$/, '')
    : parts.at(-2);
}

function capabilityGroup(id) {
  if (
    distributionCapabilityIds.has(id)
    || /^(content\.|x_twitter\.|smart_email\.|outreach_draft\.|user_voice\.|workspace_tone\.)/.test(id)
  ) {
    return 'distribution';
  }
  if (signalCapabilityIds.has(id)) {
    return 'signals';
  }
  if (
    /^(crm\.next_action|capture\.|projects\.|meeting\.|assistant\.|finance_close\.|expense_receipt\.|dashboard\.|calendar\.|finance\.|knowledge\.|workspace_scoped\.)/.test(id)
    || id === 'growth.dashboard_synopsis'
  ) {
    return 'operations';
  }
  return 'strategy';
}

function capabilityLabel(id) {
  const label = id
    .split('.').at(-1)
    .replace(/_/g, ' ')
    .replace(/\bsynthesize\b/g, 'synthesis')
    .replace(/\bderive\b/g, 'derivation')
    .replace(/\btov\b/g, 'tone of voice')
    .replace(/\bgeo seo\b/g, 'GEO and SEO')
    .replace(/\bgeo\b/g, 'GEO')
    .replace(/\bicp\b/g, 'ICP');
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function systemLabel(id) {
  return id
    .replace(/\.(yml|yaml|md)$/, '')
    .replace(/[-_.]/g, ' ')
    .replace(/\bai\b/gi, 'AI')
    .replace(/\bmcp\b/gi, 'MCP')
    .replace(/\bgtm\b/gi, 'GTM')
    .replace(/\bcrm\b/gi, 'CRM')
    .replace(/\bgeo\b/gi, 'GEO')
    .replace(/^./, (letter) => letter.toUpperCase());
}

function buildGraphNodes() {
  const files = ROMY_FILES
    .filter((file) => file.path.startsWith('.claude/agents/') || file.path.startsWith('.claude/skills/'))
    .map((file) => {
      const kind = file.path.startsWith('.claude/agents/') ? 'agent' : 'skill';
      const id = capabilityId(file, kind);
      return { id, kind, group: capabilityGroup(id), label: capabilityLabel(id) };
    });

  return graphGroups.flatMap((group) => {
    const capabilities = files.filter((file) => file.group === group.id);
    return capabilities.map((capability, index) => {
      const angle = index * 2.3999632297;
      const radius = 34 + Math.sqrt(index) * 28;
      return {
        ...capability,
        group: group.id,
        color: group.color,
        x: group.x + Math.cos(angle) * radius * 1.18,
        y: group.y + Math.sin(angle) * radius * 0.72,
      };
    });
  });
}

const graphNodes = buildGraphNodes();
const connectorFile = ROMY_FILES.find((file) => file.path === '.mcp.json');
const connectorLabels = {
  'mcp-write-server': 'External tool bridge',
  'strategy-corpus': 'Strategy corpus',
  'ai-trace': 'AI trace',
  'fused-tone': 'Voice layer',
  'prompts-module': 'Prompt composition',
  'model-router': 'Model routing',
  'steering-layer': 'Steering context',
  'preview-sandbox': 'Safe preview',
  'house-rules': 'Workspace rules',
  'knowledge-bank': 'Company knowledge',
  'seed-db-sync': 'Corpus sync',
  'cron-schedules': 'Scheduled orchestration',
  surfaces: 'Product surfaces',
  supabase: 'Data layer',
  'north-star-steer': 'Strategic direction',
  'ai-gateway': 'AI gateway',
};
let connectorNames = [];
try {
  connectorNames = Object.keys(JSON.parse(connectorFile?.content || '{}').mcpServers || {});
} catch {
  connectorNames = [];
}
const connectorNodes = connectorNames.map((name, index) => {
  const angle = -Math.PI / 2 + (index / 16) * Math.PI * 2;
  return {
    id: `connector-${name}`,
    label: connectorLabels[name] || systemLabel(name),
    x: 500 + Math.cos(angle) * 420,
    y: 350 + Math.sin(angle) * 280,
  };
});

const scheduledRuns = ROMY_FILES
  .filter((file) => file.path.startsWith('.github/workflows/'))
  .map((file) => {
    const name = file.path.split('/').at(-1);
    return { id: `schedule-${name}`, label: systemLabel(name) };
  });

const guardrails = [
  { id: 'external-action', label: 'External action block' },
  { id: 'confirmed-write', label: 'Confirmed MCP write gate' },
  { id: 'public-diagnosis', label: 'Public diagnosis guard' },
  { id: 'audit-trace', label: 'Audit trace' },
];

function ArchitectureGraph() {
  const [focus, setFocus] = useState('all');
  const [activeGraphItem, setActiveGraphItem] = useState(null);
  const focusLabels = {
    all: 'Showing the complete aggregated system',
    agents: 'Showing 50 agent nodes',
    skills: 'Showing 24 deterministic skill nodes',
    connectors: 'Showing 16 connector nodes',
  };

  return (
    <section className="architecture-section" id="architecture" aria-labelledby="architecture-heading">
      <div className="section-heading architecture-heading">
        <h2 id="architecture-heading">The system behind a single prepared move.</h2>
        <p>
          Seventy-four capabilities, 16 connectors, four guardrails and nine scheduled runs all work
          against the same company context and outcome record. This graph groups them by product area.
        </p>
      </div>

      <div className="architecture-shell">
        <div className="graph-toolbar">
          <div className="graph-filters" role="group" aria-label="Highlight part of the ecosystem graph">
            {[
              ['all', 'Whole system'],
              ['agents', '50 agents'],
              ['skills', '24 skills'],
              ['connectors', '16 connectors'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={focus === id ? 'active' : ''}
                aria-pressed={focus === id}
                onClick={() => setFocus(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="graph-status" aria-live="polite">{focusLabels[focus]}</p>
        </div>

        <div className="architecture-canvas" tabIndex="0" aria-label="Scrollable aggregated Romy system graph">
          <svg className="ecosystem-graph" viewBox="0 0 1200 700" role="img" aria-labelledby="graph-title graph-description">
            <title id="graph-title">Aggregated Romy ecosystem graph</title>
            <desc id="graph-description">
              Fifty agent nodes and twenty-four deterministic skill nodes are grouped into Operations,
              Strategy, Signals and Distribution. Sixteen connectors surround the capability network.
              Four guardrails sit before the user approval gate, and nine scheduled runs feed the system.
            </desc>

            <g className={`graph-layer graph-connectors ${focus !== 'all' && focus !== 'connectors' ? 'dimmed' : ''}`}>
              {connectorNodes.map((connector, index) => {
                const target = graphGroups[index % graphGroups.length];
                const showConnector = () => setActiveGraphItem({ ...connector, kind: 'connector', meta: 'Connector' });
                const hideConnector = () => setActiveGraphItem((current) => current?.id === connector.id ? null : current);
                return (
                  <g
                    className="graph-detail-target"
                    key={connector.id}
                    tabIndex="0"
                    role="img"
                    aria-label={`${connector.label}. Connector.`}
                    onMouseEnter={showConnector}
                    onMouseLeave={hideConnector}
                    onFocus={showConnector}
                    onBlur={hideConnector}
                    onClick={showConnector}
                  >
                    <path className="connector-edge" d={`M${connector.x} ${connector.y} Q500 350 ${target.x} ${target.y}`} />
                    <rect className="connector-hit-area" x={connector.x - 12} y={connector.y - 12} width="24" height="24" rx="3" />
                    <rect className="connector-focus-ring" x={connector.x - 8} y={connector.y - 8} width="16" height="16" rx="2" />
                    <rect className="connector-node" x={connector.x - 4} y={connector.y - 4} width="8" height="8" rx="1" />
                  </g>
                );
              })}
            </g>

            <g className="graph-schedules">
              {scheduledRuns.map((schedule, index) => {
                const x = 180 + index * 80;
                const y = index % 2 === 0 ? 36 : 664;
                const showSchedule = () => setActiveGraphItem({ ...schedule, kind: 'schedule', meta: 'Scheduled run', x, y });
                const hideSchedule = () => setActiveGraphItem((current) => current?.id === schedule.id ? null : current);
                return (
                  <g
                    className="graph-detail-target"
                    key={schedule.id}
                    tabIndex="0"
                    role="img"
                    aria-label={`${schedule.label}. Scheduled run.`}
                    onMouseEnter={showSchedule}
                    onMouseLeave={hideSchedule}
                    onFocus={showSchedule}
                    onBlur={hideSchedule}
                    onClick={showSchedule}
                  >
                    <path d={`M${x} ${y} L${x} ${y < 100 ? 74 : 626}`} />
                    <rect className="schedule-hit-area" x={x - 14} y={y - 10} width="28" height="20" />
                    <rect className="schedule-focus-ring" x={x - 8} y={y - 8} width="16" height="16" transform={`rotate(45 ${x} ${y})`} />
                    <rect className="schedule-node" x={x - 4} y={y - 4} width="8" height="8" transform={`rotate(45 ${x} ${y})`} />
                  </g>
                );
              })}
            </g>

            <g className="graph-capability-edges" aria-hidden="true">
              {graphNodes.map((node) => (
                <path key={`edge-${node.id}`} d={`M${node.x} ${node.y} Q500 350 500 350`} />
              ))}
              {graphGroups.map((group, groupIndex) => {
                const nodes = graphNodes.filter((node) => node.group === group.id);
                return nodes.slice(1).map((node, index) => {
                  const previous = nodes[(index + groupIndex * 2) % nodes.length];
                  return <path key={`local-${group.id}-${index}`} d={`M${previous.x} ${previous.y} L${node.x} ${node.y}`} />;
                });
              })}
            </g>

            {graphGroups.map((group) => (
              <g className="graph-group-label" key={group.id} transform={`translate(${group.x - 52} ${group.y - 12})`}>
                <path d="M0 0 H24" stroke={group.color} />
                <text x="0" y="24" fill={group.color}>{group.label}</text>
              </g>
            ))}

            <g className="graph-capability-nodes">
              {graphNodes.map((node) => {
                const isDimmed = focus !== 'all' && focus !== `${node.kind}s`;
                const showNode = () => setActiveGraphItem(node);
                const hideNode = () => setActiveGraphItem((current) => current?.id === node.id ? null : current);
                return (
                  <g
                    key={node.id}
                    className={`graph-node-hit ${isDimmed ? 'dimmed' : ''}`}
                    tabIndex="0"
                    role="img"
                    aria-label={`${node.label}. ${node.kind === 'agent' ? 'Agent' : 'Deterministic skill'} in ${graphGroups.find((group) => group.id === node.group)?.label}.`}
                    onMouseEnter={showNode}
                    onMouseLeave={hideNode}
                    onFocus={showNode}
                    onBlur={hideNode}
                    onClick={showNode}
                  >
                    <circle className="node-hit-area" cx={node.x} cy={node.y} r="13" />
                    <circle className="node-focus-ring" cx={node.x} cy={node.y} r="8.5" />
                    {node.kind === 'agent' ? (
                      <circle cx={node.x} cy={node.y} r="4.2" fill={node.color} />
                    ) : (
                      <circle cx={node.x} cy={node.y} r="4.8" fill="#ffffff" stroke={node.color} strokeWidth="1.5" />
                    )}
                  </g>
                );
              })}
            </g>

            <g
              className="graph-corpus"
              tabIndex="0"
              role="img"
              aria-label="Strategy corpus: Position, Audience, Channels, Plan, Content, Frameworks and Psychology."
              onMouseEnter={() => setActiveGraphItem({
                id: 'strategy-corpus',
                label: 'Strategy corpus',
                kind: 'corpus',
                group: 'strategy',
                x: 500,
                y: 238,
              })}
              onMouseLeave={() => setActiveGraphItem((current) => current?.id === 'strategy-corpus' ? null : current)}
              onFocus={() => setActiveGraphItem({
                id: 'strategy-corpus',
                label: 'Strategy corpus',
                kind: 'corpus',
                group: 'strategy',
                x: 500,
                y: 238,
              })}
              onBlur={() => setActiveGraphItem((current) => current?.id === 'strategy-corpus' ? null : current)}
            >
              <rect x="395" y="238" width="210" height="58" rx="6" />
              <text className="graph-corpus-label" x="500" y="254" textAnchor="middle">STRATEGY CORPUS</text>
              <text className="graph-corpus-sections" x="500" y="272" textAnchor="middle">Position · Audience · Channels · Plan</text>
              <text className="graph-corpus-sections" x="500" y="287" textAnchor="middle">Content · Frameworks · Psychology</text>
              <path d="M500 296 V305" />
            </g>

            <g className="graph-core" transform="translate(500 350)">
              <rect x="-84" y="-45" width="168" height="90" rx="10" />
              <text className="graph-core-label" textAnchor="middle" y="-20">ROMY CORE</text>
              <text className="graph-core-title" textAnchor="middle" y="6">Shared context</text>
              <text className="graph-core-copy" textAnchor="middle" y="28">company context · outcome record</text>
            </g>

            <g className="graph-guardrails" transform="translate(858 208)">
              <text className="graph-small-label" x="40" y="0" textAnchor="middle">GUARDRAILS ×4</text>
              <path className="guardrail-spine" d="M40 24 V260" />
              {guardrails.map((guardrail, index) => {
                const showGuardrail = () => setActiveGraphItem({
                  ...guardrail,
                  kind: 'guardrail',
                  meta: 'Guardrail',
                  x: 898,
                  y: 263 + index * 60,
                });
                const hideGuardrail = () => setActiveGraphItem((current) => current?.id === guardrail.id ? null : current);
                return (
                <g
                  className="graph-detail-target"
                  key={guardrail.id}
                  transform={`translate(0 ${40 + index * 60})`}
                  tabIndex="0"
                  role="img"
                  aria-label={`${guardrail.label}. Guardrail.`}
                  onMouseEnter={showGuardrail}
                  onMouseLeave={hideGuardrail}
                  onFocus={showGuardrail}
                  onBlur={hideGuardrail}
                  onClick={showGuardrail}
                >
                  <rect width="80" height="30" rx="4" />
                  <text x="40" y="20" textAnchor="middle">0{index + 1}</text>
                </g>
                );
              })}
            </g>

            <path className="approval-edge" d="M820 350 H850 M930 350 H967" />

            <g className="approval-gate" transform="translate(968 278)">
              <rect width="190" height="144" rx="10" />
              <text className="graph-small-label" x="95" y="32" textAnchor="middle">Human approval</text>
              <text className="approval-title" x="95" y="64" textAnchor="middle">You decide</text>
              <text className="approval-option" x="95" y="90" textAnchor="middle">approve · edit · reject</text>
              <text className="approval-note" x="95" y="118" textAnchor="middle">Nothing sends without you</text>
            </g>

            <path className="feedback-edge" d="M1063 438 C1063 606 750 640 512 444" />
            <text className="feedback-label" x="820" y="632" textAnchor="middle">Outcome returns to the record</text>

            {activeGraphItem && (() => {
              const width = 218;
              const x = Math.max(18, Math.min(activeGraphItem.x - width / 2, 1182 - width));
              const y = activeGraphItem.y < 96 ? activeGraphItem.y + 20 : activeGraphItem.y - 68;
              const group = graphGroups.find((item) => item.id === activeGraphItem.group);
              const meta = activeGraphItem.meta || (activeGraphItem.kind === 'corpus'
                ? 'Content · Frameworks · Psychology'
                : `${activeGraphItem.kind === 'agent' ? 'Agent' : 'Deterministic skill'} · ${group?.label}`);
              return (
                <g className="graph-tooltip" transform={`translate(${x} ${y})`} aria-hidden="true">
                  <rect width={width} height="52" rx="6" />
                  <text className="graph-tooltip-title" x="12" y="21">{activeGraphItem.label}</text>
                  <text className="graph-tooltip-meta" x="12" y="39">{meta}</text>
                </g>
              );
            })()}
          </svg>
        </div>

        <div className="graph-legend" aria-label="Graph legend">
          <span><i className="legend-agent" />Agent</span>
          <span><i className="legend-skill" />Deterministic skill</span>
          <span><i className="legend-connector" />Connector</span>
          <span><i className="legend-schedule" />Scheduled run</span>
          <span><i className="legend-guardrail" />Guardrail</span>
        </div>
        <p className="graph-boundary">
          This public view groups capabilities by function. Prompt content, model providers, internal
          tool names and the exact orchestration stay out of it.
        </p>
      </div>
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
            <a className="technical-link" href="#architecture">
              Behind the scenes <span aria-hidden="true">→</span>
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

        <ArchitectureGraph />
        <SystemView />
        <ProductAreas />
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
