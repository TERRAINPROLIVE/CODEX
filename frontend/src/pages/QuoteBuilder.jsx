import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, X, Check, ChevronDown, Trees, Square, Mountain,
  ShieldAlert, Sparkles, Send, Loader2, FileText, Mail, MapPin,
  Phone, User, AlertTriangle, TrendingUp, Truck, Forklift, Route,
  Trash2, Clock, Users, PackageMinus, Hourglass, FileBadge, CloudRain,
  Wrench, Boxes, Landmark, Check as CheckIcon, Info
} from "lucide-react";
import { TRADE_CATEGORIES, JOB_QUESTIONS } from "@/data/jobTypes";
import { CountUp } from "@/components/CountUp";

const STEPS = ["Client & Scope", "Site Measurements", "Subgrade AI", "AI Quote", "Send Quote"];
const ICONS = { Trees, Square, Mountain };

const fmt = (n) => `$${Math.round(n).toLocaleString("en-AU")}`;

export default function QuoteBuilder() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  // Step 1 — client & scope
  const [client, setClient] = useState({ name: "", phone: "", email: "", address: "", notes: "" });
  const [categories, setCategories] = useState([]); // ['landscaping','concreting']
  const [jobTypes, setJobTypes] = useState([]); // ['slab','site-cut']
  const [expanded, setExpanded] = useState(null);

  // Step 2 — measurements (keyed by jobTypeId)
  const [measurements, setMeasurements] = useState({});

  // Step 3 — risk acceptance
  const [acceptRisk, setAcceptRisk] = useState(true);

  // Step 4 — quote (computed)
  const quote = useMemo(() => computeQuote(jobTypes, measurements, acceptRisk), [jobTypes, measurements, acceptRisk]);

  const toggleCategory = (id) => {
    setCategories((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setExpanded(id);
  };
  const toggleJobType = (id) => {
    setJobTypes((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const canNext = () => {
    if (step === 0) return client.name.trim() && jobTypes.length > 0;
    if (step === 1) return true;
    return true;
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1);
  };
  const handleBack = () => {
    if (step === 0) navigate("/");
    else setStep((s) => s - 1);
  };

  return (
    <div className="px-5 pt-12 pb-10 min-h-screen" data-testid="quote-builder">
      {/* HEADER */}
      <header className="flex items-center justify-between mb-5">
        <button
          data-testid="qb-back"
          onClick={handleBack}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
        >
          <ArrowLeft size={18} />
        </button>
        <div className="text-center">
          <div className="text-[10.5px] font-mono tracking-wider uppercase" style={{ color: "var(--text-faint)" }}>
            Step {step + 1} / {STEPS.length}
          </div>
          <div className="font-display font-semibold text-[14.5px]" data-testid="qb-step-title">
            {STEPS[step]}
          </div>
        </div>
        <button
          data-testid="qb-close"
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
        >
          <X size={18} />
        </button>
      </header>

      {/* PROGRESS */}
      <div className="step-bar mb-7">
        <span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>

      {/* STEPS */}
      {step === 0 && (
        <Step1
          client={client}
          setClient={setClient}
          categories={categories}
          toggleCategory={toggleCategory}
          jobTypes={jobTypes}
          toggleJobType={toggleJobType}
          expanded={expanded}
          setExpanded={setExpanded}
        />
      )}
      {step === 1 && (
        <Step2 jobTypes={jobTypes} measurements={measurements} setMeasurements={setMeasurements} />
      )}
      {step === 2 && <Step3 quote={quote} acceptRisk={acceptRisk} setAcceptRisk={setAcceptRisk} />}
      {step === 3 && <Step4 quote={quote} client={client} jobTypes={jobTypes} />}
      {step === 4 && <Step5 quote={quote} client={client} jobTypes={jobTypes} onDone={() => navigate("/")} />}

      {/* FOOTER NAV */}
      {step < STEPS.length - 1 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-5 pb-5 pt-3"
             style={{ background: "linear-gradient(180deg, transparent, var(--bg) 30%)" }}>
          <button
            disabled={!canNext()}
            onClick={handleNext}
            data-testid="qb-next"
            className="gold-btn w-full rounded-2xl py-4 flex items-center justify-center gap-2 disabled:opacity-40 disabled:pointer-events-none gold-glow"
          >
            <span className="font-display font-bold text-[15.5px]">
              {step === 2 ? "Generate AI Quote" : step === 3 ? "Preview Quote" : "Continue"}
            </span>
            <ArrowRight size={18} strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- STEP 1 ---------------- */
function Step1({ client, setClient, categories, toggleCategory, jobTypes, toggleJobType, expanded, setExpanded }) {
  return (
    <div data-testid="qb-step-1">
      <SectionLabel>Client Details</SectionLabel>
      <div className="space-y-2.5 mb-7">
        <InputRow icon={User} placeholder="Client name" value={client.name}
                  onChange={(v) => setClient({ ...client, name: v })} testid="qb-client-name" />
        <InputRow icon={Phone} placeholder="Phone" value={client.phone}
                  onChange={(v) => setClient({ ...client, phone: v })} testid="qb-client-phone" />
        <InputRow icon={Mail} placeholder="Email" value={client.email}
                  onChange={(v) => setClient({ ...client, email: v })} testid="qb-client-email" />
        <InputRow icon={MapPin} placeholder="Site address" value={client.address}
                  onChange={(v) => setClient({ ...client, address: v })} testid="qb-client-address" />
        <textarea
          data-testid="qb-client-notes"
          className="input-field min-h-[90px] resize-none"
          placeholder="Job notes — anything important about the site"
          value={client.notes}
          onChange={(e) => setClient({ ...client, notes: e.target.value })}
        />
      </div>

      <SectionLabel>Trade Categories</SectionLabel>
      <p className="text-[12.5px] mb-3" style={{ color: "var(--text-muted)" }}>
        Select one or more &mdash; real jobs often overlap.
      </p>
      <div className="space-y-2.5 mb-3">
        {TRADE_CATEGORIES.map((cat) => {
          const Icon = ICONS[cat.icon] || Square;
          const active = categories.includes(cat.id);
          const open = expanded === cat.id;
          return (
            <div key={cat.id} className="bedrock-card overflow-hidden" data-testid={`qb-cat-${cat.id}`}>
              <button
                onClick={() => {
                  toggleCategory(cat.id);
                  setExpanded(open ? null : cat.id);
                }}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      background: active ? "rgba(240,185,11,0.15)" : "var(--surface-3)",
                      border: `1px solid ${active ? "rgba(240,185,11,0.4)" : "var(--border)"}`,
                    }}
                  >
                    <Icon className="lucide" size={19} style={{ color: active ? "var(--gold-bright)" : "var(--text)" }} />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-[15px]">{cat.label}</div>
                    <div className="text-[12px] font-medium" style={{ color: "rgba(255,255,255,0.55)" }}>{cat.tagline}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {active && (
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: "var(--gold)" }}
                    >
                      <Check size={13} strokeWidth={3} color="#0A0A0B" />
                    </div>
                  )}
                  <ChevronDown
                    size={18}
                    style={{
                      color: "var(--text-faint)",
                      transform: open ? "rotate(180deg)" : "rotate(0)",
                      transition: "transform 0.2s ease",
                    }}
                  />
                </div>
              </button>

              {open && (
                <div className="px-4 pb-4">
                  <div className="grid grid-cols-2 gap-2">
                    {cat.jobTypes.map((jt) => {
                      const selected = jobTypes.includes(jt.id);
                      return (
                        <button
                          key={jt.id}
                          onClick={() => toggleJobType(jt.id)}
                          data-testid={`qb-jobtype-${jt.id}`}
                          className={`select-card text-left text-[12.5px] font-medium ${selected ? "active" : ""}`}
                        >
                          {jt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {jobTypes.length > 0 && (
        <div className="flex items-center gap-2 mt-4 px-3 py-2.5 rounded-xl"
             style={{ background: "rgba(240,185,11,0.08)", border: "1px solid rgba(240,185,11,0.22)" }}>
          <Sparkles size={14} style={{ color: "var(--gold-bright)" }} />
          <span className="text-[12.5px]" style={{ color: "var(--text-muted)" }}>
            <span className="font-mono font-semibold" style={{ color: "var(--gold-bright)" }}>
              {jobTypes.length}
            </span>{" "}
            job {jobTypes.length === 1 ? "type" : "types"} selected &mdash; we&apos;ll ask smart questions next.
          </span>
        </div>
      )}
    </div>
  );
}

/* ---------------- STEP 2 ---------------- */
function Step2({ jobTypes, measurements, setMeasurements }) {
  const getQs = (id) => JOB_QUESTIONS[id] || JOB_QUESTIONS._default;
  const getLabel = (id) => {
    for (const c of TRADE_CATEGORIES) {
      const m = c.jobTypes.find((j) => j.id === id);
      if (m) return { label: m.label, cat: c.label };
    }
    return { label: id, cat: "" };
  };

  const update = (jobId, key, val) =>
    setMeasurements((prev) => ({ ...prev, [jobId]: { ...(prev[jobId] || {}), [key]: val } }));

  if (jobTypes.length === 0) {
    return (
      <div className="text-center mt-10" data-testid="qb-step-2-empty">
        <p style={{ color: "var(--text-muted)" }}>No job types selected. Go back to step 1.</p>
      </div>
    );
  }

  return (
    <div data-testid="qb-step-2" className="space-y-5">
      <SectionLabel>Site Measurements</SectionLabel>
      <p className="text-[12.5px] -mt-2" style={{ color: "var(--text-muted)" }}>
        Smart questions tailored to each job type.
      </p>
      {jobTypes.map((jt) => {
        const { label, cat } = getLabel(jt);
        const qs = getQs(jt);
        const vals = measurements[jt] || {};
        return (
          <div key={jt} className="bedrock-card p-4 relative top-hairline" data-testid={`qb-measure-${jt}`}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>{cat}</div>
                <div className="font-display font-semibold text-[15.5px]">{label}</div>
              </div>
              <span className="tag-pill tag-gold">JOB</span>
            </div>
            <div className="space-y-2.5">
              {qs.map((q) => (
                <QField key={q.key} q={q} value={vals[q.key]} onChange={(v) => update(jt, q.key, v)} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function QField({ q, value, onChange }) {
  if (q.type === "number" || q.type === "text") {
    return (
      <div>
        <label className="text-[11px] font-mono uppercase tracking-[0.16em] font-semibold mb-1.5 block" style={{ color: "rgba(255,255,255,0.55)" }}>
          {q.label}
        </label>
        <input
          className="input-field"
          type={q.type === "number" ? "number" : "text"}
          placeholder={q.placeholder}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    );
  }
  if (q.type === "select") {
    // Use compact segmented control for short option lists, wrapped for long ones
    const wrap = q.options.length > 4 || q.options.some((o) => o.length > 10);
    return (
      <div>
        <label className="text-[11px] font-mono uppercase tracking-[0.16em] font-semibold mb-1.5 block" style={{ color: "rgba(255,255,255,0.55)" }}>
          {q.label}
        </label>
        <div className={`bedrock-segmented ${wrap ? "wrap" : ""}`}>
          {q.options.map((opt) => {
            const active = value === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => onChange(opt)}
                className={`bedrock-segment ${active ? "active" : ""}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  if (q.type === "toggle") {
    const on = !!value;
    return (
      <div
        className="flex items-center justify-between py-2.5 px-3.5 rounded-lg"
        style={{ background: "rgba(0,0,0,0.20)", border: "1px solid rgba(255,255,255,0.05)" }}
      >
        <span className="text-[13px] font-medium" style={{ color: "var(--text)" }}>{q.label}</span>
        <button
          type="button"
          onClick={() => onChange(!on)}
          className={`bedrock-toggle ${on ? "on" : ""}`}
          aria-pressed={on}
          aria-label={q.label}
        >
          <span className="bedrock-toggle-knob" />
        </button>
      </div>
    );
  }
  return null;
}

/* ---------------- STEP 3 — SUBGRADE AI ---------------- */
function Step3({ quote, acceptRisk, setAcceptRisk }) {
  const flagged = [
    { icon: Truck, label: "Delivery fees", note: "Supplier 38km from site", est: 220, hit: true },
    { icon: AlertTriangle, label: "Site access", note: "Tight access — extra labour", est: 380, hit: true },
    { icon: Trash2, label: "Disposal & tip", note: "≈ 3.5T spoil to remove", est: 410, hit: true },
    { icon: CloudRain, label: "Wet weather risk", note: "Forecast risk 18% next 7d", est: 170, hit: true },
    { icon: Forklift, label: "Machine float", note: "Float to suburb", est: 0, hit: false },
    { icon: Wrench, label: "Concrete pump", note: "Not required for this job", est: 0, hit: false },
  ];
  const totalRec = flagged.reduce((s, f) => s + f.est, 0);

  return (
    <div data-testid="qb-step-3" className="space-y-5 pb-10">
      <div className="bedrock-card p-5 relative overflow-hidden top-hairline">
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(240,185,11,0.16)", border: "1px solid rgba(240,185,11,0.32)" }}
          >
            <ShieldAlert size={20} style={{ color: "var(--gold-bright)" }} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-[16px]">SUBGRADE AI</span>
              <Sparkles size={14} style={{ color: "var(--gold-bright)" }} />
            </div>
            <div className="text-[11px] font-mono tracking-wider uppercase" style={{ color: "var(--text-faint)" }}>
              Hidden cost review · v2.4
            </div>
          </div>
          <span className="tag-pill tag-red"><span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: "var(--red)" }} /> HIGH</span>
        </div>

        <p className="text-[14.5px] leading-snug" style={{ color: "var(--text)" }}>
          Detected <span className="font-semibold" style={{ color: "var(--gold-bright)" }}>access</span>,{" "}
          <span className="font-semibold" style={{ color: "var(--gold-bright)" }}>disposal</span> and{" "}
          <span className="font-semibold" style={{ color: "var(--gold-bright)" }}>delivery</span> risks.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <MetricMini label="Risk" value="High" tone="red" />
          <MetricMini label="Allowance" value={fmt(totalRec)} tone="gold" />
          <MetricMini label="Margin" value="+3.8%" tone="green" />
        </div>
      </div>

      <CollapsibleRisksList risks={flagged} totalRec={totalRec} />

      <div
        className="rounded-2xl p-4"
        style={{
          background: "linear-gradient(135deg, rgba(240,185,11,0.10), rgba(240,185,11,0.02))",
          border: "1px solid rgba(240,185,11,0.28)",
        }}
        data-testid="qb-margin-protection"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="font-display font-semibold text-[14px]">Margin Protection</span>
          <button
            onClick={() => setAcceptRisk(!acceptRisk)}
            className="text-[11px] font-mono uppercase tracking-wider"
            style={{ color: acceptRisk ? "var(--gold-bright)" : "var(--text-faint)" }}
          >
            {acceptRisk ? "Applied" : "Skipped"}
          </button>
        </div>
        <p className="text-[12.5px]" style={{ color: "var(--text-muted)" }}>
          Recommended quote adjustment{" "}
          <span className="font-mono font-bold" style={{ color: "var(--gold-bright)" }}>+{fmt(totalRec)}</span>{" "}
          to protect margin against detected hidden costs.
        </p>
        <button
          onClick={() => setAcceptRisk(!acceptRisk)}
          className={`mt-3 w-full rounded-xl py-3 font-semibold text-[13.5px] ${acceptRisk ? "gold-btn" : "ghost-btn"}`}
          data-testid="qb-apply-risk"
        >
          {acceptRisk ? "✓ Allowance Applied" : "Apply Recommended Allowance"}
        </button>
      </div>
    </div>
  );
}

function MetricMini({ label, value, tone }) {
  const colors = { red: "var(--red)", gold: "var(--gold-bright)", green: "var(--green)" };
  return (
    <div className="bedrock-card-elev px-3 py-2.5">
      <div className="text-[10px] font-mono uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
        {label}
      </div>
      <div className="font-mono font-semibold text-[15px]" style={{ color: colors[tone] }}>
        {value}
      </div>
    </div>
  );
}

/* ---------------- STEP 4 — AI Quote Summary ---------------- */
function Step4({ quote }) {
  const lineColors = {
    Labour: "var(--text)",
    Materials: "var(--text)",
    Machinery: "var(--text)",
    Disposal: "var(--text)",
    Delivery: "var(--text)",
    Margin: "var(--gold-bright)",
    GST: "var(--text-muted)",
  };

  return (
    <div data-testid="qb-step-4" className="space-y-4 pb-10">
      <div className="bedrock-card p-5 relative top-hairline">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={14} style={{ color: "var(--gold-bright)" }} />
          <span className="text-[11px] font-mono tracking-wider uppercase" style={{ color: "var(--gold-bright)" }}>
            AI Quote Generated
          </span>
        </div>
        <div className="font-display font-bold text-[36px] leading-none font-mono mt-1" data-testid="qb-total">
          <CountUp value={quote.total} prefix="$" duration={1400} />
        </div>
        <div className="text-[12px] mt-1" style={{ color: "var(--text-muted)" }}>
          Inc. GST · Margin protected at <span style={{ color: "var(--gold-bright)" }}>{quote.marginPct}%</span>
        </div>
      </div>

      <SectionLabel>Quote Breakdown</SectionLabel>
      <div className="bedrock-card divide-y" style={{ "--tw-divide-opacity": 1 }}>
        {quote.lines.map((ln, i) => (
          <div key={i} className="flex items-center justify-between px-4 py-3" data-testid={`qb-line-${ln.label}`}>
            <span className="text-[13.5px]" style={{ color: "var(--text-muted)" }}>{ln.label}</span>
            <span className="font-mono font-semibold text-[14px]" style={{ color: lineColors[ln.label] || "var(--text)" }}>
              {fmt(ln.value)}
            </span>
          </div>
        ))}
        <div className="flex items-center justify-between px-4 py-4"
             style={{ background: "rgba(240,185,11,0.06)" }}>
          <span className="font-display font-bold text-[15px]">Total (inc. GST)</span>
          <span className="font-mono font-bold text-[18px]" style={{ color: "var(--gold-bright)" }}>{fmt(quote.total)}</span>
        </div>
      </div>

      <SectionLabel>Scope Summary</SectionLabel>
      <div className="bedrock-card p-4">
        <p className="text-[13px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
          Supply and complete all selected works including labour, materials, machine hire and disposal.
          Includes site preparation, formwork (where required), reinforcement and final finish. All works
          completed to Australian Standards. Includes <span style={{ color: "var(--gold-bright)" }}>SUBGRADE AI</span> verified
          allowances for access, disposal and delivery.
        </p>
      </div>
    </div>
  );
}

/* ---------------- STEP 5 — Send Quote ---------------- */
function Step5({ quote, client, jobTypes, onDone }) {
  const [sent, setSent] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const labels = jobTypes
    .map((jt) => {
      for (const c of TRADE_CATEGORIES) {
        const m = c.jobTypes.find((j) => j.id === jt);
        if (m) return m.label;
      }
      return jt;
    })
    .join(", ");

  return (
    <div data-testid="qb-step-5" className="space-y-4 pb-32">
      <div className="bedrock-card p-5 relative top-hairline">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[10.5px] font-mono uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>Quote</div>
            <div className="font-display font-bold text-[17px]">{client.name || "New Client"}</div>
          </div>
          <span className="tag-pill tag-gold">Q-DRAFT</span>
        </div>
        <div className="text-[12.5px] space-y-1" style={{ color: "var(--text-muted)" }}>
          {client.phone && <div>{client.phone}</div>}
          {client.email && <div>{client.email}</div>}
          {client.address && (
            <div className="flex items-center gap-1">
              <MapPin size={12} /> {client.address}
            </div>
          )}
        </div>
      </div>

      <SectionLabel>Scope of Works</SectionLabel>
      <div className="bedrock-card p-4">
        <p className="text-[13px]" style={{ color: "var(--text-muted)" }}>{labels}</p>
      </div>

      <CollapsibleScopeList
        kind="inclusions"
        items={["All labour and materials", "Machine hire and float", "Spoil disposal and tip fees", "Site cleanup at completion", "Australian Standards finish"]}
      />

      <CollapsibleScopeList
        kind="exclusions"
        items={["Engineering / permits (unless quoted)", "Service relocation", "Rock breaking beyond 200mm"]}
      />

      {/* TOTAL PRICE — HIGH-IMPACT HERO BLOCK */}
      <div
        className="relative rounded-2xl p-5 overflow-hidden top-hairline"
        style={{
          background:
            "radial-gradient(140% 100% at 100% 0%, rgba(240,185,11,0.18), transparent 55%), linear-gradient(180deg, rgba(240,185,11,0.06) 0%, rgba(0,0,0,0.25) 100%)",
          border: "1px solid rgba(252,213,53,0.30)",
          boxShadow: "0 0 40px -16px rgba(240,185,11,0.45)",
        }}
        data-testid="qb-total-card"
      >
        {/* Top row — engine verified micro-label + INC. GST + info */}
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-1.5" data-testid="engine-verified">
            <span
              className="w-1.5 h-1.5 rounded-full pulse-dot"
              style={{ background: "var(--green)", boxShadow: "0 0 6px var(--green)" }}
            />
            <span
              className="font-mono uppercase font-semibold"
              style={{ fontSize: "9.5px", letterSpacing: "0.22em", color: "rgba(255,255,255,0.50)" }}
            >
              Engine&nbsp;Verified
            </span>
          </div>
          <div className="relative flex items-center gap-1.5">
            <span className="tag-pill tag-gold">INC. GST</span>
            <button
              type="button"
              onClick={() => setTipOpen((v) => !v)}
              aria-label="How was this calculated?"
              data-testid="gst-info-btn"
              className="w-5 h-5 rounded-full flex items-center justify-center transition-colors"
              style={{
                background: tipOpen ? "rgba(252,213,53,0.18)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${tipOpen ? "rgba(252,213,53,0.40)" : "rgba(255,255,255,0.10)"}`,
              }}
            >
              <Info size={11} style={{ color: tipOpen ? "var(--gold-bright)" : "rgba(255,255,255,0.55)" }} />
            </button>
            {/* Tooltip popover */}
            {tipOpen && (
              <div
                className="absolute right-0 top-full mt-2 z-30 anim-fade-up"
                style={{ width: "260px" }}
                data-testid="gst-tooltip"
              >
                <div
                  className="rounded-lg p-3 text-[11.5px] leading-snug"
                  style={{
                    background: "rgba(15, 15, 19, 0.96)",
                    border: "1px solid rgba(252,213,53,0.30)",
                    color: "rgba(255,255,255,0.75)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "0 16px 40px -8px rgba(0,0,0,0.7)",
                  }}
                >
                  <div
                    className="font-mono uppercase mb-1.5"
                    style={{ fontSize: "9px", letterSpacing: "0.22em", color: "var(--gold-bright)" }}
                  >
                    How it&apos;s calculated
                  </div>
                  Calculated by the <span style={{ color: "var(--gold-bright)" }} className="font-semibold">BEDROCK engine</span> using your site dimensions, live material rates and{" "}
                  <span style={{ color: "var(--gold-bright)" }} className="font-semibold">SUBGRADE&nbsp;AI</span> hidden-cost allowances.
                </div>
                {/* Pointer */}
                <div
                  className="absolute -top-1.5 right-2 w-3 h-3 rotate-45"
                  style={{
                    background: "rgba(15, 15, 19, 0.96)",
                    borderLeft: "1px solid rgba(252,213,53,0.30)",
                    borderTop: "1px solid rgba(252,213,53,0.30)",
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* TOTAL PRICE label */}
        <span
          className="text-[10.5px] font-mono uppercase tracking-[0.22em] font-semibold"
          style={{ color: "rgba(255,255,255,0.55)" }}
        >
          Total Price
        </span>
        {/* Big total */}
        <div
          className="font-mono font-bold leading-[1] mt-1.5"
          style={{
            fontSize: "44px",
            color: "var(--gold-bright)",
            textShadow: "0 0 24px rgba(240,185,11,0.35)",
            letterSpacing: "-0.02em",
          }}
          data-testid="qb-total"
        >
          <CountUp value={quote.total} prefix="$" duration={1200} />
        </div>

        {/* Deposit row */}
        <div className="flex items-center justify-between mt-4 pt-3.5" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="min-w-0">
            <div className="text-[13.5px] font-semibold leading-tight" style={{ color: "#FFFFFF" }}>
              Engine Calculated Deposit
            </div>
            <div
              className="font-mono mt-0.5"
              style={{ fontSize: "10.5px", letterSpacing: "0.18em", color: "#8E8E93" }}
            >
              20% &middot; PARAMETRIC
            </div>
          </div>
          <span className="font-mono font-semibold text-[18px] shrink-0" style={{ color: "var(--text)" }}>
            <CountUp value={quote.total * 0.2} prefix="$" duration={1200} />
          </span>
        </div>
      </div>

      {sent ? (
        <div className="bedrock-card p-6 text-center" data-testid="qb-sent-success"
             style={{ borderColor: "var(--green)", background: "rgba(14,203,129,0.06)" }}>
          <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
               style={{ background: "rgba(14,203,129,0.18)" }}>
            <Check size={22} style={{ color: "var(--green)" }} strokeWidth={3} />
          </div>
          <div className="font-display font-bold text-[16px] mb-1">Quote Sent</div>
          <div className="text-[12.5px]" style={{ color: "var(--text-muted)" }}>
            We&apos;ll notify you when {client.name || "the client"} opens it.
          </div>
          <button onClick={onDone} className="ghost-btn rounded-xl py-3 px-5 mt-4 text-[13px] font-semibold">
            Back to Dashboard
          </button>
        </div>
      ) : (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-5 pb-5 pt-3"
             style={{ background: "linear-gradient(180deg, transparent, var(--bg) 30%)" }}>
          <button
            onClick={() => setSent(true)}
            data-testid="qb-send-quote"
            className="gold-btn w-full rounded-2xl py-4 flex items-center justify-center gap-2 gold-glow"
          >
            <Send size={17} strokeWidth={2.5} />
            <span className="font-display font-bold text-[15.5px]">Send Quote to Client</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- Collapsible risks list (Subgrade AI — mirrors Step 5 architecture) ---------------- */
function CollapsibleRisksList({ risks, totalRec }) {
  const [open, setOpen] = useState(false);
  const hits = risks.filter((r) => r.hit);
  const count = hits.length;

  return (
    <div
      className="overflow-hidden rounded-2xl relative"
      style={{ background: "#1A1A1E", border: "1px solid rgba(255,255,255,0.06)" }}
      data-testid="qb-detected-risks"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="press-row w-full flex items-center justify-between px-4 py-3.5 text-left"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 relative"
            style={{
              background: "rgba(255, 179, 0, 0.16)",
              border: "1px solid rgba(255, 179, 0, 0.45)",
            }}
          >
            <AlertTriangle size={17} style={{ color: "#FFB300" }} strokeWidth={2.5} />
            <span
              className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full pulse-dot"
              style={{ background: "#FF3B3B", boxShadow: "0 0 6px #FF3B3B" }}
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="font-mono uppercase font-bold"
                style={{ fontSize: "10px", letterSpacing: "0.18em", color: "#FFB300" }}
              >
                SUBGRADE&nbsp;AI
              </span>
              <Sparkles size={10} style={{ color: "#FFB300" }} />
            </div>
            <div
              className="text-[14.5px] font-semibold leading-tight mt-0.5"
              style={{ color: "#FFFFFF" }}
            >
              {count} Detected Margin {count === 1 ? "Risk" : "Risks"}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0 pl-2">
          <span className="font-mono font-semibold text-[12.5px]" style={{ color: "#FFB300" }}>
            +${totalRec}
          </span>
          <ChevronDown
            size={17}
            style={{
              color: "#8E8E93",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 320ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </div>
      </button>

      <div className={`collapse-grid ${open ? "open" : ""}`}>
        <div className="inner">
          <div
            className="px-4 pt-1 pb-4 space-y-2"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div className="h-1" />
            {risks.map((f, i) => (
              <div
                key={i}
                className="flex items-start gap-3 py-2"
                data-testid={`qb-risk-${i}`}
                style={{ opacity: f.hit ? 1 : 0.50 }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{
                    background: f.hit ? "rgba(255, 179, 0, 0.12)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${f.hit ? "rgba(255, 179, 0, 0.30)" : "rgba(255,255,255,0.06)"}`,
                  }}
                >
                  <f.icon size={15} style={{ color: f.hit ? "#FFB300" : "#8E8E93" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold leading-tight" style={{ color: "#FFFFFF" }}>
                      {f.label}
                    </span>
                    {f.hit ? (
                      <span className="font-mono text-[12.5px] font-semibold shrink-0" style={{ color: "#FFB300" }}>
                        +${f.est}
                      </span>
                    ) : (
                      <span
                        className="font-mono text-[9.5px] tracking-[0.14em] shrink-0 px-1.5 py-0.5 rounded"
                        style={{ background: "rgba(255,255,255,0.04)", color: "#8E8E93" }}
                      >
                        SAFE
                      </span>
                    )}
                  </div>
                  <div className="text-[12px] mt-0.5" style={{ color: "#8E8E93" }}>
                    {f.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Collapsible scope list (Inclusions / Exclusions) ---------------- */
function CollapsibleScopeList({ kind, items }) {
  const [open, setOpen] = useState(false);
  const isInc = kind === "inclusions";
  const label = isInc ? "Inclusions" : "Exclusions";
  const Icon = isInc ? CheckIcon : X;

  // Inclusions: deep forest green pill + vibrant green check
  // Exclusions: dark burgundy pill + sharp red-orange cross
  const pill = isInc
    ? { bg: "rgba(15, 70, 45, 0.85)", border: "rgba(34, 197, 125, 0.45)", icon: "#22D67D" }
    : { bg: "rgba(61, 15, 24, 0.85)", border: "rgba(251, 110, 79, 0.45)", icon: "#FB6E4F" };

  return (
    <div
      className="overflow-hidden rounded-2xl relative"
      style={{ background: "#1A1A1E", border: "1px solid rgba(255,255,255,0.06)" }}
      data-testid={`qb-scope-${kind}`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="press-row w-full flex items-center justify-between px-4 py-3.5 text-left"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: pill.bg, border: `1px solid ${pill.border}` }}
          >
            <Icon size={17} style={{ color: pill.icon }} strokeWidth={2.8} />
          </div>
          <div>
            <div className="text-[15px] font-semibold leading-tight" style={{ color: "#FFFFFF" }}>
              {label}
            </div>
            <div
              className="text-[12px] mt-0.5 font-mono"
              style={{ letterSpacing: "0.04em", color: "#8E8E93" }}
            >
              {items.length} {items.length === 1 ? "item" : "items"}
            </div>
          </div>
        </div>
        <ChevronDown
          size={17}
          style={{
            color: "#8E8E93",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 320ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </button>

      <div className={`collapse-grid ${open ? "open" : ""}`}>
        <div className="inner">
          <div
            className="px-4 pt-1 pb-4 space-y-2.5"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div className="h-1" />
            {items.map((l) => (
              <div
                key={l}
                className="flex items-start gap-2.5 text-[13px]"
                style={{ color: isInc ? "#FFFFFF" : "rgba(255,255,255,0.78)" }}
              >
                <span
                  className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: pill.bg, border: `1px solid ${pill.border}` }}
                >
                  <Icon size={10} style={{ color: pill.icon }} strokeWidth={3.2} />
                </span>
                <span className="leading-snug">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Utilities & primitives ---------------- */
function SectionLabel({ children }) {
  return (
    <div className="text-[10.5px] font-mono uppercase tracking-[0.18em] font-semibold mb-2.5"
         style={{ color: "var(--text-muted)" }}>
      {children}
    </div>
  );
}

function InputRow({ icon: Icon, placeholder, value, onChange, testid }) {
  return (
    <div className="relative">
      <Icon className="lucide absolute left-4 top-1/2 -translate-y-1/2"
            size={16} style={{ color: "var(--text-faint)" }} />
      <input
        data-testid={testid}
        className="input-field pl-11"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function computeQuote(jobTypes, measurements, applyRisk) {
  // Simple deterministic mock calculation
  const base = jobTypes.length * 1800;
  let labour = base * 0.42;
  let materials = base * 0.30;
  let machinery = base * 0.18;
  let disposal = applyRisk ? 410 : 0;
  let delivery = applyRisk ? 220 : 0;
  // Adjust for slab area if provided
  const slabArea = parseFloat(measurements["slab"]?.area || 0);
  if (slabArea > 0) {
    materials += slabArea * 38;
    labour += slabArea * 22;
  }
  const cutArea = parseFloat(measurements["site-cut"]?.area || 0);
  if (cutArea > 0) {
    machinery += cutArea * 14;
    labour += cutArea * 6;
  }
  const wallLen = parseFloat(measurements["retaining-wall"]?.length || 0);
  if (wallLen > 0) {
    materials += wallLen * 120;
    labour += wallLen * 90;
  }
  const subtotal = labour + materials + machinery + disposal + delivery;
  const margin = subtotal * 0.22;
  const beforeGst = subtotal + margin;
  const gst = beforeGst * 0.10;
  const total = beforeGst + gst;

  return {
    lines: [
      { label: "Labour", value: labour },
      { label: "Materials", value: materials },
      { label: "Machinery", value: machinery },
      { label: "Disposal", value: disposal },
      { label: "Delivery", value: delivery },
      { label: "Margin", value: margin },
      { label: "GST", value: gst },
    ],
    subtotal,
    total,
    marginPct: 22,
  };
}
