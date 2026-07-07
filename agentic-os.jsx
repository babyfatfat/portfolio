import React, { useState, useRef, useEffect, useCallback } from "react";

/* ================================================================
   AGENTIC OS v2 — a desktop where every app is an agent.

   CORE      Assistant · Researcher (web) · Orchestrator (multi-step)
   STUDIO    Writer (papers / books / reports) · Business Plan
   FINANCE   Modeler · DCF Valuator (live math + agent read) · Deal Desk (PE/IB)
   SYSTEM    Shared memory log

   Global toggles in the menu bar:
   REGION  UEMOA (SYSCOHADA/BRVM/BCEAO context)  ⇄  GLOBAL
   LANG    FR·EN bilingual  ⇄  FR  ⇄  EN
   ================================================================ */

const T = {
  desktop: "#DCDAD3",
  grid: "#CBC9C1",
  chassis: "#F5F4F0",
  panel: "#ECEAE4",
  ink: "#1B1B20",
  muted: "#6B6A64",
  accent: "#2B3FD4",
  accentSoft: "#E4E7FB",
  green: "#1F9D63",
  amber: "#C97F1E",
  red: "#C23B22",
  dark: "#17171B",
  darkLine: "#2C2C33",
};

const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const SANS = "-apple-system, 'Segoe UI', Inter, Roboto, Helvetica, Arial, sans-serif";

/* ----------------------------- API ----------------------------- */

async function callClaude({ system, messages, tools }) {
  const body = { model: "claude-sonnet-4-6", max_tokens: 1000, messages };
  if (system) body.system = system;
  if (tools) body.tools = tools;
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  const text = (data.content || [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n")
    .trim();
  return { text, raw: data };
}

function parseJsonLoose(text) {
  const clean = text.replace(/```json|```/g, "").trim();
  const start = clean.indexOf("{") >= 0 ? clean.indexOf("{") : clean.indexOf("[");
  const end = Math.max(clean.lastIndexOf("}"), clean.lastIndexOf("]"));
  return JSON.parse(clean.slice(start, end + 1));
}

/* -------------------- Region & language context ------------------ */

function settingsContext(settings) {
  const region =
    settings.region === "uemoa"
      ? "Regional context: francophone West & Central Africa — UEMOA/CEMAC zone. Reference SYSCOHADA (OHADA) accounting alongside IFRS, the BRVM exchange, BCEAO/BEAC monetary policy, CREPMF/AMF-UMOA capital-markets regulation, CFA franc (XOF/XAF), and local market conventions (bond issuance by APE, comptes séquestres, nantissement, titrisation). Use regional comparables where relevant and flag where local practice differs from global standards."
      : "Regional context: global markets. Use international conventions (US/Europe), IFRS or US GAAP, USD/EUR, and global comparables.";
  const lang =
    settings.lang === "fr"
      ? "Répondez toujours en français professionnel."
      : settings.lang === "en"
      ? "Always respond in professional English."
      : "You are fluently bilingual French/English. Mirror the user's language; when writing in French, give key technical finance terms in English in parentheses where it aids clarity.";
  return `${region}\n${lang}`;
}

/* --------------------------- App specs -------------------------- */

const APPS = [
  { id: "assistant", name: "Assistant", key: "A1", group: "core", desc: "General-purpose agent" },
  { id: "research", name: "Researcher", key: "A2", group: "core", desc: "Live web research agent" },
  { id: "orchestrator", name: "Orchestrator", key: "A3", group: "core", desc: "Plans and runs multi-step goals" },
  { id: "writer", name: "Writer", key: "W1", group: "studio", desc: "Papers, book chapters, reports & memos" },
  { id: "bizplan", name: "Business plan", key: "W2", group: "studio", desc: "Full business-plan builder" },
  { id: "modeler", name: "Modeler", key: "F1", group: "finance", desc: "Financial model architect" },
  { id: "valuator", name: "DCF Valuator", key: "F2", group: "finance", desc: "Live DCF engine + agent read" },
  { id: "deals", name: "Deal Desk", key: "F3", group: "finance", desc: "PE & IB: memos, LBO, pitches, term sheets" },
  { id: "memory", name: "Memory", key: "M0", group: "system", desc: "Shared activity log" },
];

const WIN_SIZE = {
  assistant: [480, 460],
  research: [500, 470],
  orchestrator: [580, 500],
  writer: [560, 510],
  bizplan: [540, 500],
  modeler: [540, 500],
  valuator: [620, 540],
  deals: [560, 510],
  memory: [560, 420],
};

let zCounter = 10;
let winCounter = 1;

/* ============================ ROOT ============================== */

export default function AgenticOS() {
  const [windows, setWindows] = useState([]);
  const [busy, setBusy] = useState({});
  const [memory, setMemory] = useState([]);
  const [clock, setClock] = useState(new Date());
  const [settings, setSettings] = useState({ region: "uemoa", lang: "both" });
  const isNarrow = typeof window !== "undefined" && window.innerWidth < 720;

  useEffect(() => {
    const id = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const log = useCallback((agent, kind, text) => {
    setMemory((m) => [{ t: new Date(), agent, kind, text }, ...m].slice(0, 250));
  }, []);

  const setAgentBusy = useCallback((appId, v) => {
    setBusy((b) => ({ ...b, [appId]: v }));
  }, []);

  const openApp = (appId) => {
    setWindows((ws) => {
      const existing = ws.find((w) => w.appId === appId);
      if (existing) {
        return ws.map((w) =>
          w.id === existing.id ? { ...w, minimized: false, z: ++zCounter } : w
        );
      }
      const n = ws.length;
      const [w0, h0] = WIN_SIZE[appId] || [500, 460];
      return [
        ...ws,
        {
          id: winCounter++,
          appId,
          x: isNarrow ? 8 : 60 + (n % 6) * 46,
          y: isNarrow ? 44 : 56 + (n % 6) * 40,
          w: isNarrow ? window.innerWidth - 16 : w0,
          h: isNarrow ? Math.min(h0, window.innerHeight - 130) : h0,
          z: ++zCounter,
          minimized: false,
        },
      ];
    });
  };

  const closeWin = (id) => setWindows((ws) => ws.filter((w) => w.id !== id));
  const minimizeWin = (id) =>
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, minimized: true } : w)));
  const focusWin = (id) =>
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, z: ++zCounter } : w)));
  const moveWin = (id, x, y) =>
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, x, y } : w)));

  const anyBusy = Object.values(busy).some(Boolean);
  const common = { settings, setAgentBusy, log };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: T.desktop,
        backgroundImage: `linear-gradient(${T.grid} 1px, transparent 1px), linear-gradient(90deg, ${T.grid} 1px, transparent 1px)`,
        backgroundSize: "36px 36px",
        fontFamily: SANS,
        color: T.ink,
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      <style>{`
        @keyframes ledPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.25; } }
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
        .aos-scroll::-webkit-scrollbar { width: 8px; height: 8px; }
        .aos-scroll::-webkit-scrollbar-thumb { background: ${T.grid}; border-radius: 4px; }
        .aos-btn:focus-visible, .aos-input:focus-visible, .aos-select:focus-visible { outline: 2px solid ${T.accent}; outline-offset: 1px; }
        @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
      `}</style>

      <MenuBar clock={clock} anyBusy={anyBusy} busy={busy} settings={settings} setSettings={setSettings} />
      <DesktopHint show={windows.length === 0} openApp={openApp} />

      {windows
        .filter((w) => !w.minimized)
        .map((w) => (
          <Window
            key={w.id}
            win={w}
            onClose={() => closeWin(w.id)}
            onMinimize={() => minimizeWin(w.id)}
            onFocus={() => focusWin(w.id)}
            onMove={moveWin}
          >
            {w.appId === "assistant" && (
              <ChatAgent
                {...common}
                appId="assistant"
                agentName="Assistant"
                intro="General-purpose agent. Drafting, explaining, calculating — anything."
                placeholder="Message the Assistant…"
                systemFor={() =>
                  "You are the Assistant agent inside Agentic OS, a desktop of cooperating AI agents. Be concise, sharp, and useful. Plain prose, no markdown headers."
                }
              />
            )}
            {w.appId === "research" && <ResearchApp {...common} />}
            {w.appId === "orchestrator" && <OrchestratorApp {...common} />}
            {w.appId === "writer" && (
              <ChatAgent
                {...common}
                appId="writer"
                agentName="Writer"
                intro="Long-form writing agent. Pick a mode, then describe the piece — it will propose structure first, then draft section by section as you ask."
                placeholder="Describe what you want written…"
                modes={[
                  { id: "paper", label: "RESEARCH PAPER" },
                  { id: "book", label: "BOOK / CHAPTER" },
                  { id: "report", label: "REPORT / MEMO" },
                ]}
                systemFor={(mode) => {
                  const base = {
                    paper:
                      "You are the Writer agent in academic mode. You produce research papers: rigorous structure (abstract, introduction, literature review, methodology, analysis, conclusion), formal register, precise claims, and you flag where citations are needed with [ref]. On a new topic, first propose a titled outline with a one-line thesis, then draft sections on request.",
                    book:
                      "You are the Writer agent in book mode. You help plan and draft books and long-form chapters: narrative arc, chapter maps, consistent voice, strong openings. On a new project, first propose a chapter map with a one-line promise per chapter, then draft on request.",
                    report:
                      "You are the Writer agent in professional mode. You produce reports, analysis notes, and memos in banker style: executive summary first, findings, implications, recommendation. Tight, factual, decision-oriented. Offer a skeleton first for long documents, otherwise draft directly.",
                  }[mode];
                  return `${base} Keep each response focused — one outline or one section at a time, and end by saying what you can draft next.`;
                }}
              />
            )}
            {w.appId === "bizplan" && (
              <ChatAgent
                {...common}
                appId="bizplan"
                agentName="Business plan"
                intro="Describe the venture (activity, market, stage, funding need). The agent builds the plan piece by piece: executive summary, market, business model, financial projections logic, funding ask."
                placeholder="Describe the business…"
                systemFor={() =>
                  "You are the Business Plan agent. Given a venture, first return a tailored plan skeleton (sections with one-line intent each) plus the 3 assumptions that will make or break the plan. Then draft sections on request: executive summary, market & competition, business model & pricing, operations, financial projection logic (drivers, not fake precision), risks, and funding ask with proposed structure (equity/debt/mix). Be investor-grade: concrete numbers ranges, named comparables, no fluff."
                }
              />
            )}
            {w.appId === "modeler" && (
              <ChatAgent
                {...common}
                appId="modeler"
                agentName="Modeler"
                intro="Describe the company or transaction, and this agent architects the financial model: tab structure, drivers, key formulas, checks. Ask it for a 3-statement build, an LBO skeleton, or a project-finance layout."
                placeholder="e.g. 3-statement model for a Dakar logistics company…"
                systemFor={() =>
                  "You are the Modeler agent, a financial-model architect. Given a company or deal, design the Excel model: list tabs in build order, the driver tree (what feeds what), the key formulas in plain notation (e.g. Revenue_t = Volume_t × Price_t × (1+g)), balance checks, and circularity handling (interest ↔ debt). Distinguish inputs (blue), calculations, outputs. When accounting standards matter, map line items explicitly (e.g. SYSCOHADA Compte de Résultat ↔ IFRS income statement, EBE ↔ EBITDA). Be precise enough that the user could build the file directly from your answer."
                }
              />
            )}
            {w.appId === "valuator" && <ValuatorApp {...common} />}
            {w.appId === "deals" && (
              <ChatAgent
                {...common}
                appId="deals"
                agentName="Deal Desk"
                intro="PE & IB working agent. Pick the deliverable, describe the deal, and it drafts in desk style."
                placeholder="Describe the deal or target…"
                modes={[
                  { id: "memo", label: "INVEST. MEMO" },
                  { id: "lbo", label: "LBO TAKE" },
                  { id: "pitch", label: "PITCH ANGLE" },
                  { id: "term", label: "TERM SHEET" },
                  { id: "exit", label: "EXIT / MOIC-TRI" },
                ]}
                systemFor={(mode) =>
                  ({
                    memo: "You are the Deal Desk agent drafting a private-equity investment memo: thesis in 3 lines, business & market, financial highlights, value-creation levers, key risks & mitigants, proposed structure, and a clear recommendation. Committee-ready tone.",
                    lbo: "You are the Deal Desk agent giving an LBO quick take: sources & uses, sensible leverage for the sector, debt tranches and pricing logic, deleveraging path, base-case returns math (entry/exit multiple, MOIC, IRR/TRI) with explicit assumptions, and the two variables that drive returns most.",
                    pitch: "You are the Deal Desk agent shaping an investment-banking pitch: the client's situation, the strategic angle, comparable transactions to cite, the proposed mandate (sell-side, raise, bond issuance…), and a slide-by-slide storyline for the pitch book.",
                    term: "You are the Deal Desk agent drafting an indicative term sheet: instrument, amount, pricing, maturity, ranking, covenants, security package, conditions precedent, governance rights. Present as labeled clauses. Mark clearly as indicative and non-binding.",
                    exit: "You are the Deal Desk agent running exit analysis for a fund position: exit routes (trade sale, secondary, IPO/BRVM listing, buyback), valuation cross-check (DCF, comparables, ANCC where relevant), and returns math — MOIC/MoM and IRR/TRI with the holding-period math shown.",
                  }[mode])
                }
              />
            )}
            {w.appId === "memory" && <MemoryApp memory={memory} clear={() => setMemory([])} />}
          </Window>
        ))}

      <Dock apps={APPS} openApp={openApp} busy={busy} windows={windows} />
    </div>
  );
}

/* ============================ MENU BAR ========================== */

function MenuBar({ clock, anyBusy, busy, settings, setSettings }) {
  const running = APPS.filter((a) => busy[a.id]).map((a) => a.name);
  const cycleRegion = () =>
    setSettings((s) => ({ ...s, region: s.region === "uemoa" ? "global" : "uemoa" }));
  const cycleLang = () =>
    setSettings((s) => ({ ...s, lang: s.lang === "both" ? "fr" : s.lang === "fr" ? "en" : "both" }));
  const chip = {
    background: "#232329",
    border: `1px solid #3A3A44`,
    color: "#E9E8E2",
    fontFamily: MONO,
    fontSize: 10,
    letterSpacing: "0.1em",
    padding: "3px 8px",
    cursor: "pointer",
  };
  return (
    <div
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: 34,
        background: T.dark,
        color: "#E9E8E2",
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "0 12px",
        fontFamily: MONO,
        fontSize: 11,
        letterSpacing: "0.08em",
        zIndex: 9000,
        borderBottom: `1px solid ${T.darkLine}`,
        overflow: "hidden",
      }}
    >
      <span style={{ fontWeight: 700, whiteSpace: "nowrap" }}>AGENTIC&nbsp;OS</span>
      <button className="aos-btn" style={chip} onClick={cycleRegion} title="Toggle regional tuning for all agents">
        {settings.region === "uemoa" ? "◉ UEMOA" : "○ GLOBAL"}
      </button>
      <button className="aos-btn" style={chip} onClick={cycleLang} title="Cycle agent working language">
        {settings.lang === "both" ? "FR·EN" : settings.lang.toUpperCase()}
      </button>
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          color: anyBusy ? "#8FA0FF" : "#7C7B85",
          minWidth: 0,
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis",
        }}
      >
        <span
          style={{
            width: 7, height: 7, borderRadius: "50%", flexShrink: 0,
            background: anyBusy ? "#8FA0FF" : "#4A4A52",
            animation: anyBusy ? "ledPulse 1s infinite" : "none",
          }}
        />
        {anyBusy ? `RUNNING: ${running.join(", ").toUpperCase()}` : "IDLE"}
      </span>
      <span style={{ marginLeft: "auto", whiteSpace: "nowrap" }}>
        {clock.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
      </span>
    </div>
  );
}

/* =========================== DESKTOP HINT ======================= */

function DesktopHint({ show, openApp }) {
  if (!show) return null;
  const btn = (label, id, primary) => (
    <button
      className="aos-btn"
      onClick={() => openApp(id)}
      style={{
        background: primary ? T.accent : T.chassis,
        color: primary ? "#fff" : T.ink,
        border: `1px solid ${T.ink}`,
        padding: "9px 18px",
        fontFamily: MONO,
        fontSize: 11,
        letterSpacing: "0.12em",
        cursor: "pointer",
        boxShadow: `3px 3px 0 ${T.ink}`,
      }}
    >
      {label}
    </button>
  );
  return (
    <div
      style={{
        position: "absolute",
        top: "50%", left: "50%",
        transform: "translate(-50%, -55%)",
        textAlign: "center",
        maxWidth: 520,
        padding: "0 20px",
      }}
    >
      <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.25em", color: T.muted }}>
        BOOT SEQUENCE COMPLETE · 9 AGENTS ONLINE
      </div>
      <h1 style={{ fontSize: 44, margin: "10px 0 6px", fontWeight: 800, letterSpacing: "-0.02em" }}>
        Agentic OS
      </h1>
      <p style={{ color: T.muted, fontSize: 14, lineHeight: 1.5, margin: "0 0 22px" }}>
        Every app on this desktop is an agent — research, writing, financial modeling, DCF
        valuation, PE &amp; IB deal work. Toggle UEMOA/Global tuning and FR/EN in the menu bar.
      </p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        {btn("ORCHESTRATOR", "orchestrator", true)}
        {btn("DCF VALUATOR", "valuator")}
        {btn("DEAL DESK", "deals")}
      </div>
    </div>
  );
}

/* ============================ WINDOW ============================ */

function Window({ win, children, onClose, onMinimize, onFocus, onMove }) {
  const drag = useRef(null);

  const onTitleDown = (e) => {
    onFocus();
    drag.current = { sx: e.clientX, sy: e.clientY, ox: win.x, oy: win.y };
    const move = (ev) => {
      if (!drag.current) return;
      const nx = drag.current.ox + (ev.clientX - drag.current.sx);
      const ny = Math.max(36, drag.current.oy + (ev.clientY - drag.current.sy));
      onMove(win.id, nx, ny);
    };
    const up = () => {
      drag.current = null;
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  const app = APPS.find((a) => a.id === win.appId);

  return (
    <div
      onMouseDown={onFocus}
      style={{
        position: "absolute",
        left: win.x, top: win.y,
        width: win.w, height: win.h,
        zIndex: win.z,
        background: T.chassis,
        border: `1px solid ${T.ink}`,
        boxShadow: `5px 5px 0 rgba(27,27,32,0.9)`,
        display: "flex",
        flexDirection: "column",
        maxWidth: "calc(100vw - 12px)",
      }}
    >
      <div
        onMouseDown={onTitleDown}
        style={{
          height: 32,
          background: T.panel,
          borderBottom: `1px solid ${T.ink}`,
          display: "flex",
          alignItems: "center",
          padding: "0 10px",
          gap: 10,
          cursor: "move",
          flexShrink: 0,
        }}
      >
        <span style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.1em", background: T.ink, color: T.chassis, padding: "2px 6px" }}>
          {app.key}
        </span>
        <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.12em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {app.name.toUpperCase()}
        </span>
        <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          <TitleBtn label="–" title="Minimize" onClick={onMinimize} />
          <TitleBtn label="×" title="Close" onClick={onClose} danger />
        </span>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>{children}</div>
    </div>
  );
}

function TitleBtn({ label, onClick, title, danger }) {
  return (
    <button
      className="aos-btn"
      title={title}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onMouseDown={(e) => e.stopPropagation()}
      style={{
        width: 20, height: 20,
        border: `1px solid ${T.ink}`,
        background: danger ? T.red : T.chassis,
        color: danger ? "#fff" : T.ink,
        fontSize: 12, lineHeight: "18px",
        cursor: "pointer", padding: 0, fontFamily: MONO,
      }}
    >
      {label}
    </button>
  );
}

/* ============================= DOCK ============================= */

function Dock({ apps, openApp, busy, windows }) {
  const groups = ["core", "studio", "finance", "system"];
  return (
    <div
      style={{
        position: "absolute",
        bottom: 12,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        alignItems: "stretch",
        gap: 6,
        background: T.dark,
        border: `1px solid ${T.darkLine}`,
        padding: 6,
        zIndex: 9000,
        boxShadow: "0 6px 24px rgba(0,0,0,0.35)",
        maxWidth: "calc(100vw - 16px)",
        overflowX: "auto",
      }}
      className="aos-scroll"
    >
      {groups.map((g, gi) => (
        <React.Fragment key={g}>
          {gi > 0 && <div style={{ width: 1, background: T.darkLine, margin: "4px 2px" }} />}
          {apps
            .filter((a) => a.group === g)
            .map((a) => {
              const isOpen = windows.some((w) => w.appId === a.id && !w.minimized);
              const isBusy = !!busy[a.id];
              return (
                <button
                  key={a.id}
                  className="aos-btn"
                  onClick={() => openApp(a.id)}
                  title={a.desc}
                  style={{
                    background: isOpen ? "#232329" : "transparent",
                    border: `1px solid ${isOpen ? "#3A3A44" : "transparent"}`,
                    color: "#E9E8E2",
                    padding: "7px 10px",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 5,
                    minWidth: 78,
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      width: 8, height: 8, borderRadius: "50%",
                      background: isBusy ? "#8FA0FF" : isOpen ? T.green : "#3E3E47",
                      animation: isBusy ? "ledPulse 0.9s infinite" : "none",
                    }}
                  />
                  <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em", whiteSpace: "nowrap" }}>
                    {a.name.toUpperCase()}
                  </span>
                </button>
              );
            })}
        </React.Fragment>
      ))}
    </div>
  );
}

/* ====================== SHARED UI PIECES ======================== */

function AppInput({ value, onChange, onSubmit, placeholder, disabled, buttonLabel = "RUN" }) {
  return (
    <div style={{ display: "flex", gap: 8, padding: 10, borderTop: `1px solid ${T.ink}`, background: T.panel, flexShrink: 0 }}>
      <input
        className="aos-input"
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && !disabled && onSubmit()}
        style={{
          flex: 1,
          border: `1px solid ${T.ink}`,
          background: "#fff",
          padding: "8px 10px",
          fontFamily: SANS,
          fontSize: 13,
          color: T.ink,
          minWidth: 0,
        }}
      />
      <button
        className="aos-btn"
        onClick={onSubmit}
        disabled={disabled}
        style={{
          border: `1px solid ${T.ink}`,
          background: disabled ? T.grid : T.accent,
          color: "#fff",
          fontFamily: MONO,
          fontSize: 11,
          letterSpacing: "0.1em",
          padding: "0 14px",
          cursor: disabled ? "default" : "pointer",
          flexShrink: 0,
        }}
      >
        {buttonLabel}
      </button>
    </div>
  );
}

function Bubble({ role, children }) {
  const isUser = role === "user";
  return (
    <div style={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start" }}>
      <div
        style={{
          maxWidth: "88%",
          background: isUser ? T.ink : "#fff",
          color: isUser ? T.chassis : T.ink,
          border: `1px solid ${T.ink}`,
          padding: "8px 11px",
          fontSize: 13,
          lineHeight: 1.55,
          whiteSpace: "pre-wrap",
          userSelect: "text",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Thinking({ label = "AGENT WORKING" }) {
  return (
    <div style={{ fontFamily: MONO, fontSize: 11, color: T.accent, letterSpacing: "0.12em" }}>
      <span style={{ animation: "blink 1s infinite" }}>▮</span> {label}…
    </div>
  );
}

function ModeBar({ modes, mode, setMode, disabled }) {
  return (
    <div style={{ display: "flex", gap: 6, padding: "8px 10px 0", flexWrap: "wrap", flexShrink: 0 }}>
      {modes.map((m) => (
        <button
          key={m.id}
          className="aos-btn"
          disabled={disabled}
          onClick={() => setMode(m.id)}
          style={{
            border: `1px solid ${T.ink}`,
            background: mode === m.id ? T.ink : T.chassis,
            color: mode === m.id ? T.chassis : T.ink,
            fontFamily: MONO,
            fontSize: 9,
            letterSpacing: "0.1em",
            padding: "4px 9px",
            cursor: disabled ? "default" : "pointer",
          }}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

/* ===================== GENERIC CHAT AGENT ======================= */

function ChatAgent({ appId, agentName, intro, placeholder, systemFor, modes, settings, setAgentBusy, log, tools }) {
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState(modes ? modes[0].id : null);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [msgs, running]);

  const send = async () => {
    const q = input.trim();
    if (!q || running) return;
    const history = [...msgs, { role: "user", content: q }];
    setMsgs(history);
    setInput("");
    setRunning(true);
    setAgentBusy(appId, true);
    log(agentName, "task", q.slice(0, 80));
    try {
      const { text } = await callClaude({
        system: `${systemFor(mode)}\n\n${settingsContext(settings)}`,
        messages: history.map(({ role, content }) => ({ role, content })),
        tools,
      });
      setMsgs((m) => [...m, { role: "assistant", content: text }]);
      log(agentName, "done", text.slice(0, 80));
    } catch (e) {
      setMsgs((m) => [...m, { role: "assistant", content: `System error: ${e.message}. Try again.` }]);
      log(agentName, "error", e.message);
    } finally {
      setRunning(false);
      setAgentBusy(appId, false);
    }
  };

  return (
    <>
      {modes && <ModeBar modes={modes} mode={mode} setMode={setMode} disabled={running} />}
      <div ref={scrollRef} className="aos-scroll" style={{ flex: 1, overflowY: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
        {msgs.length === 0 && (
          <p style={{ color: T.muted, fontSize: 13, margin: 0, lineHeight: 1.5 }}>{intro}</p>
        )}
        {msgs.map((m, i) => (
          <Bubble key={i} role={m.role}>{m.content}</Bubble>
        ))}
        {running && <Thinking />}
      </div>
      <AppInput value={input} onChange={setInput} onSubmit={send} disabled={running} placeholder={placeholder} buttonLabel="SEND" />
    </>
  );
}

/* ========================= RESEARCH APP ========================= */

function ResearchApp({ settings, setAgentBusy, log }) {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [running, setRunning] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [items]);

  const run = async () => {
    const q = input.trim();
    if (!q || running) return;
    setInput("");
    setRunning(true);
    setAgentBusy("research", true);
    setItems((it) => [...it, { q, pending: true }]);
    log("Researcher", "task", q.slice(0, 80));
    try {
      const { text, raw } = await callClaude({
        system: `You are the Researcher agent inside Agentic OS. Use web search when the question needs current information. Answer in tight, factual prose with the key findings first. No markdown headers.\n\n${settingsContext(settings)}`,
        messages: [{ role: "user", content: q }],
        tools: [{ type: "web_search_20250305", name: "web_search" }],
      });
      const searches = (raw.content || []).filter((b) => b.type === "server_tool_use").length;
      setItems((it) => it.map((x) => (x.q === q && x.pending ? { q, a: text, searches } : x)));
      log("Researcher", "done", `${searches || 0} searches — ${text.slice(0, 60)}`);
    } catch (e) {
      setItems((it) => it.map((x) => (x.q === q && x.pending ? { q, a: `System error: ${e.message}.` } : x)));
      log("Researcher", "error", e.message);
    } finally {
      setRunning(false);
      setAgentBusy("research", false);
    }
  };

  return (
    <>
      <div ref={scrollRef} className="aos-scroll" style={{ flex: 1, overflowY: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 14 }}>
        {items.length === 0 && (
          <p style={{ color: T.muted, fontSize: 13, margin: 0 }}>
            This agent searches the live web. Try “BCEAO policy rate today”, “latest Brent crude price”, or “recent BRVM bond issuances”.
          </p>
        )}
        {items.map((it, i) => (
          <div key={i}>
            <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.08em", color: T.accent, marginBottom: 6 }}>
              QUERY → {it.q}
            </div>
            {it.pending ? (
              <Thinking label="SEARCHING THE WEB" />
            ) : (
              <div style={{ background: "#fff", border: `1px solid ${T.ink}`, padding: "10px 12px", fontSize: 13, lineHeight: 1.55, whiteSpace: "pre-wrap", userSelect: "text" }}>
                {it.a}
                {it.searches > 0 && (
                  <div style={{ marginTop: 8, fontFamily: MONO, fontSize: 10, color: T.muted, letterSpacing: "0.08em" }}>
                    {it.searches} WEB SEARCH{it.searches > 1 ? "ES" : ""} PERFORMED
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      <AppInput value={input} onChange={setInput} onSubmit={run} disabled={running} placeholder="Research question…" buttonLabel="SEARCH" />
    </>
  );
}

/* ======================= ORCHESTRATOR APP ======================= */

function OrchestratorApp({ settings, setAgentBusy, log }) {
  const [goal, setGoal] = useState("");
  const [phase, setPhase] = useState("idle");
  const [steps, setSteps] = useState([]);
  const [finalReport, setFinalReport] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [steps, finalReport, phase]);

  const run = async () => {
    const g = goal.trim();
    if (!g || phase === "planning" || phase === "running") return;
    setSteps([]);
    setFinalReport("");
    setPhase("planning");
    setAgentBusy("orchestrator", true);
    log("Orchestrator", "goal", g.slice(0, 80));
    try {
      const planRes = await callClaude({
        system:
          "You are the Orchestrator agent of Agentic OS, coordinating specialist worker agents (research with web access, financial analysis, valuation, writing). Decompose the user's goal into 2 to 4 sequential steps. Respond ONLY with raw JSON, no markdown fences, no preamble: {\"steps\": [{\"title\": \"short step name\", \"instruction\": \"precise instruction for a worker agent\", \"needsWeb\": true|false}]}",
        messages: [{ role: "user", content: g }],
      });
      const plan = parseJsonLoose(planRes.text);
      const planned = plan.steps.slice(0, 4).map((s) => ({ ...s, status: "queued", result: "" }));
      setSteps(planned);
      setPhase("running");
      log("Orchestrator", "plan", planned.map((s) => s.title).join(" → "));

      const results = [];
      for (let i = 0; i < planned.length; i++) {
        setSteps((st) => st.map((s, j) => (j === i ? { ...s, status: "running" } : s)));
        const context = results
          .map((r, j) => `Step ${j + 1} (${planned[j].title}) result:\n${r}`)
          .join("\n\n");
        const { text } = await callClaude({
          system: `You are a worker agent inside Agentic OS executing one step of a larger plan. Do exactly what the instruction says. Be concise and concrete. No markdown headers.\n\n${settingsContext(settings)}`,
          messages: [
            {
              role: "user",
              content: `Overall goal: ${g}\n\n${context ? context + "\n\n" : ""}Your step: ${planned[i].instruction}`,
            },
          ],
          tools: planned[i].needsWeb ? [{ type: "web_search_20250305", name: "web_search" }] : undefined,
        });
        results.push(text);
        setSteps((st) => st.map((s, j) => (j === i ? { ...s, status: "done", result: text } : s)));
        log("Orchestrator", "step", `${planned[i].title} — done`);
      }

      const synth = await callClaude({
        system: `You are the Orchestrator agent. Synthesize the step results into one final deliverable that directly satisfies the goal. Clear prose, no markdown headers.\n\n${settingsContext(settings)}`,
        messages: [
          {
            role: "user",
            content: `Goal: ${g}\n\n${results.map((r, j) => `Step ${j + 1} (${planned[j].title}):\n${r}`).join("\n\n")}\n\nProduce the final answer.`,
          },
        ],
      });
      setFinalReport(synth.text);
      setPhase("done");
      log("Orchestrator", "done", synth.text.slice(0, 80));
    } catch (e) {
      setPhase("error");
      setFinalReport(`Run failed: ${e.message}. Adjust the goal and run again.`);
      log("Orchestrator", "error", e.message);
    } finally {
      setAgentBusy("orchestrator", false);
    }
  };

  const statusDot = { queued: T.grid, running: T.accent, done: T.green };

  return (
    <>
      <div ref={scrollRef} className="aos-scroll" style={{ flex: 1, overflowY: "auto", padding: 12 }}>
        {phase === "idle" && (
          <p style={{ color: T.muted, fontSize: 13, margin: 0, lineHeight: 1.5 }}>
            Hand this agent a whole goal — it plans, dispatches worker agents (web access when
            needed), then synthesizes a deliverable. Try: “Research the West African cement
            sector, sketch a DCF approach for a mid-size producer, and draft the thesis section
            of an investment memo.”
          </p>
        )}
        {phase === "planning" && <Thinking label="DRAFTING PLAN" />}
        {steps.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.2em", color: T.muted }}>
              EXECUTION PLAN
            </div>
            {steps.map((s, i) => (
              <div key={i} style={{ border: `1px solid ${T.ink}`, background: "#fff" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", borderBottom: s.result ? `1px solid ${T.grid}` : "none" }}>
                  <span
                    style={{
                      width: 8, height: 8, borderRadius: "50%",
                      background: statusDot[s.status],
                      animation: s.status === "running" ? "ledPulse 0.9s infinite" : "none",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.06em" }}>
                    {String(i + 1).padStart(2, "0")} · {s.title}
                  </span>
                  {s.needsWeb && (
                    <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 9, color: T.accent, letterSpacing: "0.1em" }}>
                      WEB
                    </span>
                  )}
                </div>
                {s.result && (
                  <div style={{ padding: "8px 10px", fontSize: 12.5, lineHeight: 1.5, whiteSpace: "pre-wrap", userSelect: "text" }}>
                    {s.result}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {(phase === "done" || phase === "error") && finalReport && (
          <div style={{ marginTop: 14 }}>
            <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.2em", color: phase === "error" ? T.red : T.green, marginBottom: 6 }}>
              {phase === "error" ? "RUN FAILED" : "FINAL DELIVERABLE"}
            </div>
            <div
              style={{
                border: `1px solid ${T.ink}`,
                borderLeft: `4px solid ${phase === "error" ? T.red : T.accent}`,
                background: phase === "error" ? "#FBEBE7" : T.accentSoft,
                padding: "10px 12px",
                fontSize: 13,
                lineHeight: 1.55,
                whiteSpace: "pre-wrap",
                userSelect: "text",
              }}
            >
              {finalReport}
            </div>
          </div>
        )}
      </div>
      <AppInput
        value={goal}
        onChange={setGoal}
        onSubmit={run}
        disabled={phase === "planning" || phase === "running"}
        placeholder="Give the Orchestrator a goal…"
        buttonLabel="EXECUTE"
      />
    </>
  );
}

/* ========================= DCF VALUATOR ========================= */

const fmt = (n) =>
  Math.abs(n) >= 1000
    ? n.toLocaleString(undefined, { maximumFractionDigits: 0 })
    : n.toLocaleString(undefined, { maximumFractionDigits: 1 });

function computeDCF(p) {
  const years = 5;
  const rows = [];
  let rev = p.revenue;
  let prevRev = p.revenue;
  let pvSum = 0;
  for (let t = 1; t <= years; t++) {
    prevRev = rev;
    rev = t === 1 ? p.revenue * (1 + p.growth) : rev * (1 + p.growth);
    const ebitda = rev * p.margin;
    const da = rev * p.da;
    const ebit = ebitda - da;
    const nopat = ebit * (1 - p.tax);
    const capex = rev * p.capex;
    const dnwc = (rev - (t === 1 ? p.revenue : prevRev)) * p.nwc;
    const fcf = nopat + da - capex - dnwc;
    const df = 1 / Math.pow(1 + p.wacc, t);
    const pv = fcf * df;
    pvSum += pv;
    rows.push({ t, rev, ebitda, fcf, pv });
  }
  const lastFcf = rows[rows.length - 1].fcf;
  const tv = (lastFcf * (1 + p.gt)) / (p.wacc - p.gt);
  const pvTv = tv / Math.pow(1 + p.wacc, years);
  const ev = pvSum + pvTv;
  const equity = ev - p.netDebt;
  return { rows, tv, pvTv, pvSum, ev, equity };
}

function ValuatorApp({ settings, setAgentBusy, log }) {
  const [inp, setInp] = useState({
    currency: "XOF m",
    revenue: 10000,
    growth: 8,
    margin: 25,
    da: 5,
    capex: 7,
    nwc: 10,
    tax: 27.5,
    wacc: 14,
    gt: 3,
    netDebt: 2000,
  });
  const [out, setOut] = useState(null);
  const [err, setErr] = useState("");
  const [read, setRead] = useState("");
  const [reading, setReading] = useState(false);

  const set = (k) => (e) => setInp((s) => ({ ...s, [k]: e.target.value }));

  const run = () => {
    setRead("");
    const p = {
      revenue: +inp.revenue,
      growth: +inp.growth / 100,
      margin: +inp.margin / 100,
      da: +inp.da / 100,
      capex: +inp.capex / 100,
      nwc: +inp.nwc / 100,
      tax: +inp.tax / 100,
      wacc: +inp.wacc / 100,
      gt: +inp.gt / 100,
      netDebt: +inp.netDebt,
    };
    if (Object.values(p).some((v) => Number.isNaN(v))) {
      setErr("All fields must be numbers.");
      setOut(null);
      return;
    }
    if (p.wacc <= p.gt) {
      setErr("WACC must be greater than terminal growth — otherwise the terminal value is undefined.");
      setOut(null);
      return;
    }
    setErr("");
    const r = computeDCF(p);
    setOut(r);
    log("DCF Valuator", "done", `EV ${fmt(r.ev)} ${inp.currency} · Equity ${fmt(r.equity)} ${inp.currency}`);
  };

  const agentRead = async () => {
    if (!out || reading) return;
    setReading(true);
    setAgentBusy("valuator", true);
    log("DCF Valuator", "task", "Agent read on DCF output");
    try {
      const { text } = await callClaude({
        system: `You are the Valuation agent inside Agentic OS. Give a professional read on a completed 5-year DCF: sanity-check the assumptions, name the 2 or 3 inputs the value is most sensitive to, note what a banker would challenge, and suggest one cross-check (comparables, transaction multiples, or ANCC where relevant). 5 to 8 sentences, no markdown headers.\n\n${settingsContext(settings)}`,
        messages: [
          {
            role: "user",
            content: `Inputs (currency ${inp.currency}): revenue year 0 = ${inp.revenue}, growth ${inp.growth}%/yr, EBITDA margin ${inp.margin}%, D&A ${inp.da}% of revenue, capex ${inp.capex}% of revenue, NWC ${inp.nwc}% of Δrevenue, tax ${inp.tax}%, WACC ${inp.wacc}%, terminal growth ${inp.gt}%, net debt ${inp.netDebt}.\nOutputs: PV of explicit FCF = ${fmt(out.pvSum)}, PV of terminal value = ${fmt(out.pvTv)} (terminal value ${fmt(out.tv)}), Enterprise value = ${fmt(out.ev)}, Equity value = ${fmt(out.equity)}. Terminal value is ${((out.pvTv / out.ev) * 100).toFixed(0)}% of EV.`,
          },
        ],
      });
      setRead(text);
      log("DCF Valuator", "done", text.slice(0, 80));
    } catch (e) {
      setRead(`System error: ${e.message}.`);
      log("DCF Valuator", "error", e.message);
    } finally {
      setReading(false);
      setAgentBusy("valuator", false);
    }
  };

  const fields = [
    ["revenue", "Revenue Y0"],
    ["growth", "Growth %/yr"],
    ["margin", "EBITDA margin %"],
    ["da", "D&A % rev"],
    ["capex", "Capex % rev"],
    ["nwc", "NWC % Δrev"],
    ["tax", "Tax %"],
    ["wacc", "WACC %"],
    ["gt", "Terminal g %"],
    ["netDebt", "Net debt"],
  ];

  const cellHead = { fontFamily: MONO, fontSize: 10, letterSpacing: "0.08em", color: T.muted, textAlign: "right", padding: "4px 8px", borderBottom: `1px solid ${T.ink}` };
  const cell = { fontFamily: MONO, fontSize: 11.5, textAlign: "right", padding: "4px 8px", borderBottom: `1px solid ${T.grid}` };

  return (
    <div className="aos-scroll" style={{ flex: 1, overflowY: "auto", padding: 12, userSelect: "text" }}>
      <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.2em", color: T.muted, marginBottom: 8 }}>
        ASSUMPTIONS · 5-YEAR UNLEVERED DCF
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(105px, 1fr))", gap: 8 }}>
        <label style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.08em", color: T.muted }}>CURRENCY</span>
          <select
            className="aos-select"
            value={inp.currency}
            onChange={set("currency")}
            style={{ border: `1px solid ${T.ink}`, background: "#fff", padding: "6px", fontFamily: MONO, fontSize: 11 }}
          >
            <option>XOF m</option>
            <option>XAF m</option>
            <option>USD m</option>
            <option>EUR m</option>
          </select>
        </label>
        {fields.map(([k, label]) => (
          <label key={k} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.08em", color: T.muted }}>{label.toUpperCase()}</span>
            <input
              className="aos-input"
              value={inp[k]}
              onChange={set(k)}
              inputMode="decimal"
              style={{ border: `1px solid ${T.ink}`, background: "#fff", padding: "6px", fontFamily: MONO, fontSize: 11.5, textAlign: "right", minWidth: 0 }}
            />
          </label>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button
          className="aos-btn"
          onClick={run}
          style={{ border: `1px solid ${T.ink}`, background: T.accent, color: "#fff", fontFamily: MONO, fontSize: 11, letterSpacing: "0.1em", padding: "8px 16px", cursor: "pointer" }}
        >
          COMPUTE
        </button>
        <button
          className="aos-btn"
          onClick={agentRead}
          disabled={!out || reading}
          style={{ border: `1px solid ${T.ink}`, background: !out || reading ? T.grid : T.ink, color: "#fff", fontFamily: MONO, fontSize: 11, letterSpacing: "0.1em", padding: "8px 16px", cursor: !out || reading ? "default" : "pointer" }}
        >
          AGENT READ
        </button>
      </div>

      {err && (
        <div style={{ marginTop: 10, border: `1px solid ${T.red}`, background: "#FBEBE7", color: T.red, padding: "8px 10px", fontSize: 12.5 }}>
          {err}
        </div>
      )}

      {out && (
        <>
          <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.2em", color: T.muted, margin: "16px 0 6px" }}>
            PROJECTION ({inp.currency})
          </div>
          <div style={{ overflowX: "auto", border: `1px solid ${T.ink}`, background: "#fff" }} className="aos-scroll">
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 380 }}>
              <thead>
                <tr>
                  <th style={{ ...cellHead, textAlign: "left" }}>YEAR</th>
                  {out.rows.map((r) => (
                    <th key={r.t} style={cellHead}>Y{r.t}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Revenue", (r) => r.rev],
                  ["EBITDA", (r) => r.ebitda],
                  ["FCF", (r) => r.fcf],
                  ["PV of FCF", (r) => r.pv],
                ].map(([label, f]) => (
                  <tr key={label}>
                    <td style={{ ...cell, textAlign: "left", fontFamily: SANS, fontSize: 12 }}>{label}</td>
                    {out.rows.map((r) => (
                      <td key={r.t} style={cell}>{fmt(f(r))}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8, marginTop: 10 }}>
            {[
              ["PV EXPLICIT FCF", out.pvSum],
              ["PV TERMINAL VALUE", out.pvTv],
              ["ENTERPRISE VALUE", out.ev],
              ["EQUITY VALUE", out.equity],
            ].map(([label, v], i) => (
              <div key={label} style={{ border: `1px solid ${T.ink}`, background: i >= 2 ? T.accentSoft : "#fff", padding: "8px 10px" }}>
                <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em", color: T.muted }}>{label}</div>
                <div style={{ fontFamily: MONO, fontSize: 16, fontWeight: 700, marginTop: 2 }}>
                  {fmt(v)} <span style={{ fontSize: 10, fontWeight: 400, color: T.muted }}>{inp.currency}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ fontFamily: MONO, fontSize: 10, color: T.muted, marginTop: 6, letterSpacing: "0.06em" }}>
            TERMINAL VALUE = {((out.pvTv / out.ev) * 100).toFixed(0)}% OF EV
          </div>
        </>
      )}

      {reading && <div style={{ marginTop: 12 }}><Thinking label="VALUATION AGENT REVIEWING" /></div>}
      {read && (
        <div style={{ marginTop: 12, border: `1px solid ${T.ink}`, borderLeft: `4px solid ${T.accent}`, background: T.accentSoft, padding: "10px 12px", fontSize: 13, lineHeight: 1.55, whiteSpace: "pre-wrap" }}>
          {read}
        </div>
      )}
    </div>
  );
}

/* ========================== MEMORY APP ========================== */

function MemoryApp({ memory, clear }) {
  const kindColor = { task: T.accent, goal: T.accent, plan: T.amber, step: T.muted, done: T.green, error: T.red };
  return (
    <>
      <div className="aos-scroll" style={{ flex: 1, overflowY: "auto", padding: 12 }}>
        {memory.length === 0 ? (
          <p style={{ color: T.muted, fontSize: 13, margin: 0 }}>
            Shared system memory. Every agent writes its activity here as it works.
          </p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: MONO, fontSize: 11 }}>
            <tbody>
              {memory.map((m, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${T.grid}` }}>
                  <td style={{ padding: "6px 8px 6px 0", color: T.muted, whiteSpace: "nowrap", verticalAlign: "top" }}>
                    {m.t.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                  </td>
                  <td style={{ padding: "6px 8px 6px 0", whiteSpace: "nowrap", verticalAlign: "top" }}>
                    {m.agent.toUpperCase()}
                  </td>
                  <td style={{ padding: "6px 8px 6px 0", color: kindColor[m.kind] || T.ink, whiteSpace: "nowrap", verticalAlign: "top" }}>
                    {m.kind.toUpperCase()}
                  </td>
                  <td style={{ padding: "6px 0", color: T.ink, fontFamily: SANS, fontSize: 12, userSelect: "text" }}>
                    {m.text}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div style={{ padding: 10, borderTop: `1px solid ${T.ink}`, background: T.panel, display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
        <span style={{ fontFamily: MONO, fontSize: 10, color: T.muted, letterSpacing: "0.1em" }}>
          {memory.length} ENTRIES · SESSION ONLY
        </span>
        <button
          className="aos-btn"
          onClick={clear}
          style={{ border: `1px solid ${T.ink}`, background: T.chassis, fontFamily: MONO, fontSize: 10, letterSpacing: "0.1em", padding: "5px 12px", cursor: "pointer" }}
        >
          CLEAR
        </button>
      </div>
    </>
  );
}
