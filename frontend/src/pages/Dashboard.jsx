import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell, Search, Plus, Camera, UserPlus, CalendarPlus,
  ArrowUpRight, ArrowRight, ShieldAlert, Sparkles, Activity,
  Send, Clock, CheckCircle2, FileEdit, ChevronRight, TrendingUp,
  ChevronDown, TrendingDown, Phone
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { CountUp } from "@/components/CountUp";
import SwipeReveal from "@/components/SwipeReveal";
import { ActivityRowSkeleton, StatSkeleton } from "@/components/Skeleton";
import { USER, SNAPSHOT, PIPELINE, RECENT_ACTIVITY, DASHBOARD_RISKS } from "@/data/mockData";

const fmtMoney = (n) => `$${n.toLocaleString("en-AU")}`;

function StatTile({ label, value, accent, delta, testid, isMoney, raw }) {
  return (
    <div className="bedrock-card-elev px-3.5 py-3 flex flex-col gap-1.5" data-testid={testid}>
      <div className="text-[11px] tracking-wider uppercase font-semibold" style={{ color: "var(--text-faint)" }}>
        {label}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="font-mono font-semibold text-[22px] leading-none" style={{ color: accent || "var(--text)" }}>
          {raw !== undefined ? (
            <CountUp value={raw} prefix={isMoney ? "$" : ""} />
          ) : (
            value
          )}
        </span>
        {delta && (
          <span className="text-[10.5px] font-mono" style={{ color: "var(--green)" }}>
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}

function PipelineRow({ icon: Icon, label, count, tone }) {
  const colors = {
    draft: "var(--text-muted)",
    sent: "var(--amber)",
    followup: "var(--red)",
    approved: "var(--green)",
  };
  const c = colors[tone];
  return (
    <button
      className="press-row w-full flex items-center justify-between py-4 px-1 rounded-lg"
      data-testid={`pipeline-row-${tone}`}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid var(--border-strong)",
            backdropFilter: "blur(8px)",
          }}
        >
          <Icon className="lucide" size={16} style={{ color: c }} />
        </div>
        <span className="text-[14px] font-medium" style={{ color: "var(--text)" }}>{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-mono font-semibold text-[15px]" style={{ color: c }}>{String(count).padStart(2, "0")}</span>
        <ChevronRight className="lucide" size={16} style={{ color: "var(--text-faint)" }} />
      </div>
    </button>
  );
}

function ActivityCard({ item }) {
  const statusTag = {
    "Sent": "tag-amber",
    "Awaiting Approval": "tag-amber",
    "Approved": "tag-green",
  }[item.status] || "tag-mute";

  return (
    <button
      data-testid={`activity-${item.id}`}
      className="bedrock-card hover-lift w-full text-left p-4 flex items-center gap-3"
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: "var(--surface-3)", border: "1px solid var(--border)" }}
      >
        <span className="font-display font-bold text-[13px]" style={{ color: "var(--gold-bright)" }}>
          {item.client.split(" ").map(s => s[0]).slice(0, 2).join("")}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[14.5px] font-semibold truncate">{item.client}</span>
          <span className="font-mono text-[10.5px]" style={{ color: "var(--text-faint)" }}>{item.when}</span>
        </div>
        <div className="flex items-center justify-between gap-2 mt-0.5">
          <span className="text-[12px] truncate" style={{ color: "var(--text-muted)" }}>
            {item.quoteNo} · {item.job}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 mt-2">
          <span className="font-mono font-semibold text-[15px]" style={{ color: "var(--gold-bright)" }}>
            {fmtMoney(item.amount)}
          </span>
          <span className={`tag-pill ${statusTag}`}>{item.status}</span>
        </div>
      </div>
    </button>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [subgradeOpen, setSubgradeOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 850);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="px-6 pt-14 pb-8" data-testid="dashboard-page">
      {/* HEADER */}
      <header className="flex items-center justify-between mb-8" data-testid="dashboard-header">
        <Logo />
        <button
          aria-label="Notifications"
          data-testid="notifications-btn"
          className="relative w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
        >
          <Bell className="lucide" size={18} style={{ color: "var(--text)" }} />
          <span
            className="absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full text-[10px] font-bold font-mono flex items-center justify-center px-1"
            style={{ background: "var(--gold)", color: "#0A0A0B" }}
          >
            3
          </span>
        </button>
      </header>

      {/* GREETING + alert */}
      <div className="mb-5 reveal reveal-1">
        <div className="text-[12.5px] font-mono tracking-wider uppercase" style={{ color: "var(--text-faint)" }}>
          Good morning
        </div>
        <h1 className="font-display font-bold text-[30px] leading-tight mt-1" data-testid="greeting">
          {USER.name}<span style={{ color: "var(--gold-bright)" }}>.</span>
        </h1>
        <div
          className="mt-3 flex items-center gap-2 text-[12.5px] px-3 py-2 rounded-lg w-fit"
          style={{ background: "rgba(250,178,62,0.08)", border: "1px solid rgba(250,178,62,0.22)", color: "var(--amber)" }}
          data-testid="alert-follow-up"
        >
          <Activity className="lucide" size={14} />
          <span className="font-medium">3 quotes awaiting follow up</span>
        </div>
      </div>

      {/* SEARCH */}
      <div className="relative mb-6 reveal reveal-2" data-testid="search-wrap">
        <Search
          className="lucide absolute left-4 top-1/2 -translate-y-1/2"
          size={17}
          style={{ color: "var(--text-faint)" }}
        />
        <input
          data-testid="search-input"
          className="input-field pl-11"
          placeholder="Search clients, quotes or jobs…"
        />
      </div>

      {/* PRIMARY ACTION — NEW QUOTE */}
      <button
        data-testid="new-quote-btn"
        onClick={() => navigate("/new-quote")}
        className="gold-btn gold-sweep hover-lift-gold w-full rounded-2xl px-6 py-6 mb-6 flex items-center justify-between gold-glow reveal reveal-3"
      >
        <div className="text-left">
          <div className="font-display font-bold text-[20px] leading-tight">New Quote</div>
          <div className="text-[12.5px] opacity-70 font-medium mt-0.5">Create a new quote</div>
        </div>
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.18)" }}
        >
          <Plus size={24} strokeWidth={2.6} />
        </div>
      </button>

      {/* QUICK ACTIONS */}
      <div className="grid grid-cols-3 gap-2.5 mb-6 reveal reveal-4" data-testid="quick-actions">
        {[
          { icon: Camera, label: "Upload\nPhotos", id: "upload-photos" },
          { icon: UserPlus, label: "New\nClient", id: "new-client" },
          { icon: CalendarPlus, label: "Schedule\nVisit", id: "schedule-visit" },
        ].map(({ icon: Icon, label, id }) => (
          <button
            key={id}
            data-testid={`quick-action-${id}`}
            className="bedrock-card hover-lift p-4 flex flex-col items-start gap-3"
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(240,185,11,0.10)", border: "1px solid rgba(240,185,11,0.18)" }}
            >
              <Icon className="lucide" size={16} style={{ color: "var(--gold-bright)" }} />
            </div>
            <span className="text-[12.5px] font-semibold leading-tight whitespace-pre-line">{label}</span>
          </button>
        ))}
      </div>

      {/* BUSINESS SNAPSHOT */}
      <section className="mb-6 reveal reveal-5" data-testid="snapshot-section">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-[15px]">Business Snapshot</h2>
          <span className="text-[11px] font-mono tracking-wider uppercase" style={{ color: "var(--text-faint)" }}>
            This week
          </span>
        </div>
        <div className="bedrock-card p-4 grid grid-cols-2 gap-3 relative top-hairline">
          {loading ? (
            <>
              <StatSkeleton /><StatSkeleton /><StatSkeleton /><StatSkeleton />
            </>
          ) : (
            <>
              <StatTile label="Quotes Sent" value={SNAPSHOT.quotesSent} raw={SNAPSHOT.quotesSent} testid="stat-quotes-sent" />
              <StatTile label="Awaiting" value={SNAPSHOT.awaitingApproval} raw={SNAPSHOT.awaitingApproval} accent="var(--amber)" testid="stat-awaiting" />
              <StatTile label="Jobs Won" value={SNAPSHOT.jobsWon} raw={SNAPSHOT.jobsWon} accent="var(--green)" testid="stat-jobs-won" />
              <StatTile label="Revenue" value={fmtMoney(SNAPSHOT.revenue)} raw={SNAPSHOT.revenue} isMoney accent="var(--gold-bright)" delta="+12.4%" testid="stat-revenue" />
            </>
          )}
        </div>
      </section>

      {/* QUOTE PIPELINE */}
      <section className="mb-6 reveal reveal-6" data-testid="pipeline-section">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-[15px]">Quote Pipeline</h2>
          <button
            data-testid="pipeline-view-all"
            onClick={() => navigate("/quotes")}
            className="text-[11px] font-mono tracking-wider uppercase flex items-center gap-1"
            style={{ color: "var(--gold-bright)" }}
          >
            View all <ArrowUpRight size={12} />
          </button>
        </div>
        <div className="bedrock-card px-4 divide-y" style={{ "--tw-divide-opacity": 1 }}>
          <PipelineRow icon={FileEdit} label="Draft Quotes" count={PIPELINE.draft} tone="draft" />
          <div className="divider" />
          <PipelineRow icon={Send} label="Sent Quotes" count={PIPELINE.sent} tone="sent" />
          <div className="divider" />
          <PipelineRow icon={Clock} label="Follow Up Required" count={PIPELINE.followUp} tone="followup" />
          <div className="divider" />
          <PipelineRow icon={CheckCircle2} label="Approved" count={PIPELINE.approved} tone="approved" />
        </div>
      </section>

      {/* SUBGRADE AI — ELITE HERO CARD */}
      <section className="mb-7 reveal reveal-7" data-testid="subgrade-card">
        <div
          className="subgrade-card"
          onClick={() => setSubgradeOpen((o) => !o)}
          role="button"
          tabIndex={0}
          aria-expanded={subgradeOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSubgradeOpen((o) => !o);
            }
          }}
        >
          <div className="subgrade-inner">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center relative"
                  style={{
                    background: "linear-gradient(180deg, rgba(252,213,53,0.20), rgba(240,185,11,0.08))",
                    border: "1px solid rgba(252,213,53,0.35)",
                  }}
                >
                  <ShieldAlert className="lucide" size={18} style={{ color: "var(--gold-bright)" }} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-[15px] tracking-tight">SUBGRADE AI</span>
                    <Sparkles size={13} style={{ color: "var(--gold-bright)" }} className="pulse-dot" />
                  </div>
                  <div className="text-[10px] font-mono tracking-[0.15em] uppercase" style={{ color: "var(--text-faint)" }}>
                    Hidden Cost Intelligence
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="tag-pill tag-red">
                  <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: "var(--red)" }} />
                  Margin Risk
                </span>
              </div>
            </div>

            {/* Headline */}
            <p className="text-[15px] leading-snug mb-5" style={{ color: "var(--text)" }}>
              <span style={{ color: "var(--gold-bright)" }} className="font-semibold">2 quotes</span>{" "}
              may be missing <span className="font-semibold">delivery</span>,{" "}
              <span className="font-semibold">access</span> or{" "}
              <span className="font-semibold">disposal</span> allowances.
            </p>

            {/* CONTRAST METRICS — always visible, the wow moment */}
            <div className="grid grid-cols-2 gap-3 mb-1" data-testid="subgrade-contrast">
              <div className="rounded-xl p-3.5" style={{ background: "rgba(246,70,93,0.06)", border: "1px solid rgba(246,70,93,0.18)" }}>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <TrendingDown size={11} style={{ color: "var(--red)" }} />
                  <span className="text-[9.5px] font-mono tracking-[0.15em] uppercase" style={{ color: "var(--red)" }}>Without AI</span>
                </div>
                <div className="font-mono font-bold text-[20px] leading-none mb-1" style={{ color: "var(--red)" }}>
                  −3.8%
                </div>
                <div className="text-[10.5px]" style={{ color: "var(--text-faint)" }}>margin loss</div>
                <div className="contrast-bar contrast-bar-red mt-2.5">
                  <span style={{ width: subgradeOpen ? "32%" : "0%" }} />
                </div>
              </div>
              <div className="rounded-xl p-3.5 relative overflow-hidden"
                   style={{ background: "rgba(240,185,11,0.08)", border: "1px solid rgba(252,213,53,0.30)" }}>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <TrendingUp size={11} style={{ color: "var(--gold-bright)" }} />
                  <span className="text-[9.5px] font-mono tracking-[0.15em] uppercase" style={{ color: "var(--gold-bright)" }}>With AI</span>
                </div>
                <div className="font-mono font-bold text-[20px] leading-none mb-1" style={{ color: "var(--gold-bright)" }}>
                  +22.0%
                </div>
                <div className="text-[10.5px]" style={{ color: "var(--text-faint)" }}>protected margin</div>
                <div className="contrast-bar contrast-bar-gold mt-2.5">
                  <span style={{ width: subgradeOpen ? "92%" : "0%" }} />
                </div>
              </div>
            </div>

            {/* Toggle hint */}
            <div className="flex items-center justify-center gap-1.5 mt-4 select-none">
              <span className="text-[10.5px] font-mono tracking-[0.18em] uppercase"
                    style={{ color: "var(--text-faint)" }}>
                {subgradeOpen ? "Hide details" : "Tap to expand"}
              </span>
              <ChevronDown
                size={13}
                style={{
                  color: "var(--text-faint)",
                  transform: subgradeOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 320ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              />
            </div>

            {/* ACCORDION — Detected risks with staggered reveal */}
            <div className={`subgrade-expand ${subgradeOpen ? "open" : ""}`}>
              <div className="inner">
                <div className="mt-5 pt-5" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="text-[10px] font-mono tracking-[0.18em] uppercase mb-3"
                       style={{ color: "var(--text-faint)" }}>
                    Detected risks
                  </div>
                  <div className="space-y-2 mb-4">
                    {DASHBOARD_RISKS.map((r, idx) => (
                      <div
                        key={idx}
                        className="subgrade-stagger flex items-center justify-between text-[12.5px] px-3.5 py-2.5 rounded-lg"
                        style={{
                          background: "rgba(255,255,255,0.025)",
                          border: "1px solid rgba(255,255,255,0.06)",
                          "--i": idx + 1,
                        }}
                        data-testid={`subgrade-risk-${idx}`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono font-semibold text-[11px] px-1.5 py-0.5 rounded"
                                style={{ background: "rgba(240,185,11,0.10)", color: "var(--gold-bright)" }}>
                            {r.quote}
                          </span>
                          <span className="truncate" style={{ color: "var(--text-muted)" }}>{r.flag}</span>
                        </div>
                        <span className="font-mono font-semibold text-[13px] shrink-0"
                              style={{ color: "var(--amber)" }}>+${r.est}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA inside expanded state */}
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate("/subgrade"); }}
                    className="subgrade-stagger w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl press-row"
                    style={{
                      background: "linear-gradient(180deg, rgba(240,185,11,0.14), rgba(240,185,11,0.06))",
                      border: "1px solid rgba(252,213,53,0.30)",
                      "--i": DASHBOARD_RISKS.length + 1,
                    }}
                    data-testid="subgrade-review-btn"
                  >
                    <div className="text-left">
                      <div className="text-[10px] font-mono uppercase tracking-[0.18em]" style={{ color: "var(--text-faint)" }}>
                        Recommended action
                      </div>
                      <div className="text-[13.5px] font-semibold" style={{ color: "var(--gold-bright)" }}>
                        Review full SUBGRADE report
                      </div>
                    </div>
                    <ArrowRight size={17} style={{ color: "var(--gold-bright)" }} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECENT ACTIVITY */}
      <section data-testid="recent-activity">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-[15px]">Recent Activity</h2>
          <button
            className="text-[11px] font-mono tracking-wider uppercase flex items-center gap-1"
            style={{ color: "var(--gold-bright)" }}
            data-testid="recent-view-all"
          >
            <TrendingUp size={12} /> All
          </button>
        </div>
        <div className="space-y-2.5">
          {loading ? (
            <>
              <ActivityRowSkeleton />
              <ActivityRowSkeleton />
              <ActivityRowSkeleton />
            </>
          ) : (
            RECENT_ACTIVITY.map((item) => (
              <SwipeReveal
                key={item.id}
                testid={`activity-swipe-${item.id}`}
                actions={
                  <>
                    <button
                      className="swipe-action-btn gold"
                      data-testid={`activity-call-${item.id}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Phone size={16} />
                      <span>Call</span>
                    </button>
                    <button
                      className="swipe-action-btn amber"
                      data-testid={`activity-followup-${item.id}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Send size={16} />
                      <span>Nudge</span>
                    </button>
                  </>
                }
              >
                <ActivityCard item={item} />
              </SwipeReveal>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
