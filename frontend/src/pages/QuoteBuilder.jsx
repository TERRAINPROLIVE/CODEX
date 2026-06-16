import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, X, Check, ChevronDown, Trees, Square, Mountain,
  ShieldAlert, Sparkles, Send, Loader2, FileText, Mail, MapPin,
  Phone, User, AlertTriangle, TrendingUp, Truck, Forklift, Route,
  Trash2, Clock, Users, PackageMinus, Hourglass, FileBadge, CloudRain,
  Wrench, Boxes, Landmark, Check as CheckIcon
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
                    <div className="text-[11.5px]" style={{ color: "var(--text-faint)" }}>{cat.tagline}</div>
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
        <label className="text-[11.5px] font-mono uppercase tracking-wider mb-1.5 block" style={{ color: "var(--text-faint)" }}>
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
    return (
      <div>
        <label className="text-[11.5px] font-mono uppercase tracking-wider mb-1.5 block" style={{ color: "var(--text-faint)" }}>
          {q.label}
        </label>
        <div className="flex flex-wrap gap-1.5">
          {q.options.map((opt) => {
            const active = value === opt;
            return (
              <button
                key={opt}
                onClick={() => onChange(opt)}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all`}
                style={{
                  background: active ? "rgba(240,185,11,0.12)" : "var(--surface)",
                  color: active ? "var(--gold-bright)" : "var(--text)",
                  border: `1px solid ${active ? "rgba(240,185,11,0.4)" : "var(--border)"}`,
                }}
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
        className="flex items-center justify-between py-2 px-3 rounded-lg"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
      >
        <span className="text-[13px] font-medium">{q.label}</span>
        <button
          onClick={() => onChange(!on)}
          className="relative w-11 h-6 rounded-full transition-colors"
          style={{ background: on ? "var(--gold)" : "var(--surface-3)" }}
        >
          <span
            className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
            style={{ left: on ? "22px" : "2px" }}
          />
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

      <SectionLabel>Detected Risks</SectionLabel>
      <div className="space-y-2">
        {flagged.map((f, i) => (
          <div
            key={i}
            className="bedrock-card p-3.5 flex items-center gap-3"
            data-testid={`qb-risk-${i}`}
            style={{ opacity: f.hit ? 1 : 0.55 }}
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
              style={{
                background: f.hit ? "rgba(246,70,93,0.08)" : "var(--surface-3)",
                border: `1px solid ${f.hit ? "rgba(246,70,93,0.18)" : "var(--border)"}`,
              }}
            >
              <f.icon size={17} style={{ color: f.hit ? "var(--red)" : "var(--text-muted)" }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-[13.5px] font-semibold">{f.label}</span>
                {f.hit ? (
                  <span className="font-mono text-[12.5px] font-semibold" style={{ color: "var(--amber)" }}>
                    +${f.est}
                  </span>
                ) : (
                  <span className="font-mono text-[10.5px]" style={{ color: "var(--text-faint)" }}>SAFE</span>
                )}
              </div>
              <div className="text-[11.5px]" style={{ color: "var(--text-muted)" }}>{f.note}</div>
            </div>
          </div>
        ))}
      </div>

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

      <SectionLabel>Inclusions</SectionLabel>
      <div className="bedrock-card p-4 space-y-2">
        {["All labour and materials", "Machine hire and float", "Spoil disposal and tip fees", "Site cleanup at completion", "Australian Standards finish"].map((l) => (
          <div key={l} className="flex items-center gap-2 text-[13px]" style={{ color: "var(--text)" }}>
            <CheckIcon size={14} style={{ color: "var(--green)" }} /> {l}
          </div>
        ))}
      </div>

      <SectionLabel>Exclusions</SectionLabel>
      <div className="bedrock-card p-4 space-y-2">
        {["Engineering / permits (unless quoted)", "Service relocation", "Rock breaking beyond 200mm"].map((l) => (
          <div key={l} className="flex items-center gap-2 text-[13px]" style={{ color: "var(--text-muted)" }}>
            <X size={14} style={{ color: "var(--red)" }} /> {l}
          </div>
        ))}
      </div>

      <div className="bedrock-card p-5"
           style={{ background: "linear-gradient(135deg, rgba(240,185,11,0.08), transparent)" }}>
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-[12px] font-mono uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>Total Price</span>
          <span className="font-mono font-bold text-[28px]" style={{ color: "var(--gold-bright)" }}>
            <CountUp value={quote.total} prefix="$" duration={1100} />
          </span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]" style={{ color: "var(--text-muted)" }}>
          <span>Deposit (20%)</span>
          <span className="font-mono font-semibold" style={{ color: "var(--text)" }}>{fmt(quote.total * 0.2)}</span>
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

/* ---------------- Utilities & primitives ---------------- */
function SectionLabel({ children }) {
  return (
    <div className="text-[10.5px] font-mono uppercase tracking-wider font-semibold mb-2.5"
         style={{ color: "var(--text-faint)" }}>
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
