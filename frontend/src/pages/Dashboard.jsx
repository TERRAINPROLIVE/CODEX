import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell, Search, ArrowUpRight, ArrowRight, ShieldAlert, Sparkles, Activity,
  TrendingUp, Phone, Send, Clock, ChevronRight, CalendarClock
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { CountUp } from "@/components/CountUp";
import SwipeReveal from "@/components/SwipeReveal";
import { ActivityRowSkeleton, StatSkeleton } from "@/components/Skeleton";
import { USER, SNAPSHOT, RECENT_ACTIVITY, FOLLOWUPS, MARGIN_AT_RISK } from "@/data/mockData";

const fmtMoney = (n) => `$${n.toLocaleString("en-AU")}`;

/* ---------- Stat tile (Hero metrics) ---------- */
function StatTile({ label, value, accent, delta, testid, isMoney, raw, large }) {
  return (
    <div className={`bedrock-card-elev ${large ? "p-4" : "px-3.5 py-3"} flex flex-col gap-1.5`} data-testid={testid}>
      <div className="text-[10.5px] tracking-[0.16em] uppercase font-semibold" style={{ color: "var(--text-muted)" }}>
        {label}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span
          className={`font-mono font-semibold leading-none ${large ? "text-[28px]" : "text-[22px]"}`}
          style={{ color: accent || "var(--text)" }}
        >
          {raw !== undefined ? (
            <CountUp value={raw} prefix={isMoney ? "$" : ""} />
          ) : (
            value
          )}
        </span>
        {delta && (
          <span className="text-[10.5px] font-mono font-semibold" style={{ color: "var(--green)" }}>
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}

/* ---------- Recent activity row ---------- */
function ActivityCard({ item }) {
  const statusTag = {
    "Sent": "tag-amber",
    "Awaiting Approval": "tag-amber",
    "Approved": "tag-green",
  }[item.status] || "tag-mute";

  return (
    <div
      data-testid={`activity-${item.id}`}
      className="bedrock-card hover-lift w-full text-left p-4 flex items-center gap-3"
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border-strong)" }}
      >
        <span className="font-display font-bold text-[13px]" style={{ color: "var(--gold-bright)" }}>
          {item.client.split(" ").map(s => s[0]).slice(0, 2).join("")}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <span className="text-[14.5px] font-semibold truncate min-w-0">{item.client}</span>
          <span className="font-mono text-[10.5px] shrink-0" style={{ color: "var(--text-muted)" }}>{item.when}</span>
        </div>
        <div className="flex items-center justify-between gap-2 mt-0.5 min-w-0">
          <span className="text-[12px] truncate min-w-0" style={{ color: "var(--text-muted)" }}>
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
    </div>
  );
}

/* ---------- Follow-up row ---------- */
function FollowupRow({ item, onNudge, onCall }) {
  const riskTag = item.risk === "high" ? "tag-red" : "tag-amber";
  const ageColor = item.age >= 7 ? "var(--red)" : "var(--amber)";
  return (
    <div className="bedrock-card hover-lift p-4" data-testid={`followup-${item.id}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono font-semibold text-[11.5px] shrink-0" style={{ color: "var(--gold-bright)" }}>
            {item.quoteNo}
          </span>
          <span className={`tag-pill ${riskTag} shrink-0`}>{item.risk.toUpperCase()} RISK</span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <Clock size={11} style={{ color: ageColor }} />
          <span className="font-mono text-[10.5px] font-semibold" style={{ color: ageColor }}>
            {item.age}d
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 mb-1.5 min-w-0">
        <span className="font-display font-semibold text-[14.5px] truncate min-w-0">{item.client}</span>
        <span className="font-mono font-semibold text-[15px] shrink-0" style={{ color: "var(--gold-bright)" }}>
          {fmtMoney(item.amount)}
        </span>
      </div>
      <div className="text-[12px] mb-3 truncate" style={{ color: "var(--text-muted)" }}>
        {item.job} · {item.note}
      </div>
      <div className="flex gap-2">
        <button
          onClick={onCall}
          className="ghost-btn flex-1 rounded-lg py-2 text-[12px] font-semibold flex items-center justify-center gap-1.5"
          data-testid={`followup-call-${item.id}`}
        >
          <Phone size={12} /> Call
        </button>
        <button
          onClick={onNudge}
          className="gold-btn flex-1 rounded-lg py-2 text-[12px] font-semibold flex items-center justify-center gap-1.5"
          data-testid={`followup-nudge-${item.id}`}
        >
          <Send size={12} /> Nudge
        </button>
      </div>
    </div>
  );
}

/* =========================================================== */

export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("activity"); // activity | followup

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 850);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="px-6 pt-12 pb-6" data-testid="dashboard-page">
      {/* HEADER */}
      <header className="flex items-center justify-between mb-5" data-testid="dashboard-header">
        <Logo />
        <button
          aria-label="Notifications"
          data-testid="notifications-btn"
          className="relative w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-strong)" }}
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

      {/* GREETING — compact */}
      <div className="mb-4 reveal reveal-1">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-[12px] font-mono tracking-[0.16em] uppercase" style={{ color: "var(--text-muted)" }}>
            Good morning
          </span>
          <span className="font-display font-bold text-[22px] leading-none" data-testid="greeting">
            {USER.name}<span style={{ color: "var(--gold-bright)" }}>.</span>
          </span>
        </div>
      </div>

      {/* SEARCH — prominent */}
      <div className="relative mb-5 reveal reveal-2" data-testid="search-wrap">
        <Search
          className="lucide absolute left-4 top-1/2 -translate-y-1/2"
          size={17}
          style={{ color: "var(--text-muted)" }}
        />
        <input
          data-testid="search-input"
          className="input-field pl-11"
          placeholder="Search clients, quotes or jobs…"
        />
      </div>

      {/* HERO METRIC — Business Snapshot at the top */}
      <section className="mb-4 reveal reveal-3" data-testid="snapshot-section">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="font-display font-semibold text-[13px] tracking-tight" style={{ color: "var(--text)" }}>
            Business Snapshot
          </h2>
          <span className="text-[10px] font-mono tracking-[0.18em] uppercase" style={{ color: "var(--text-muted)" }}>
            This week
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {loading ? (
            <>
              <StatSkeleton /><StatSkeleton /><StatSkeleton /><StatSkeleton />
            </>
          ) : (
            <>
              <StatTile
                large
                label="Revenue"
                raw={SNAPSHOT.revenue}
                isMoney
                accent="var(--gold-bright)"
                delta="+12.4%"
                testid="stat-revenue"
              />
              <StatTile
                large
                label="Jobs Won"
                raw={SNAPSHOT.jobsWon}
                accent="var(--green)"
                testid="stat-jobs-won"
              />
              <StatTile
                label="Quotes Sent"
                raw={SNAPSHOT.quotesSent}
                testid="stat-quotes-sent"
              />
              <StatTile
                label="Awaiting"
                raw={SNAPSHOT.awaitingApproval}
                accent="var(--amber)"
                testid="stat-awaiting"
              />
            </>
          )}
        </div>
      </section>

      {/* SUBGRADE AI WARNING BANNER */}
      <button
        onClick={() => navigate("/subgrade")}
        data-testid="subgrade-banner"
        className="reveal reveal-4 w-full text-left mb-7 rounded-2xl overflow-hidden hover-lift-gold"
        style={{
          background: "linear-gradient(90deg, rgba(240,185,11,0.10) 0%, rgba(240,185,11,0.04) 60%, rgba(0,0,0,0.20) 100%)",
          border: "1px solid rgba(252,213,53,0.30)",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.02), 0 0 20px -8px rgba(240,185,11,0.30)",
        }}
      >
        <div className="flex items-center gap-3.5 p-4">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 relative"
            style={{
              background: "linear-gradient(180deg, rgba(252,213,53,0.25), rgba(240,185,11,0.10))",
              border: "1px solid rgba(252,213,53,0.40)",
            }}
          >
            <ShieldAlert size={19} style={{ color: "var(--gold-bright)" }} />
            <span
              className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full pulse-dot"
              style={{ background: "var(--red)", boxShadow: "0 0 6px var(--red)" }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-[9.5px] font-mono tracking-[0.20em] uppercase font-bold" style={{ color: "var(--gold-bright)" }}>
                SUBGRADE&nbsp;AI
              </span>
              <Sparkles size={10} style={{ color: "var(--gold-bright)" }} />
            </div>
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="font-mono font-bold text-[20px] leading-none" style={{ color: "var(--gold-bright)" }}>
                <CountUp value={MARGIN_AT_RISK} prefix="$" duration={1400} />
              </span>
              <span className="text-[12.5px] font-medium" style={{ color: "var(--text)" }}>
                unprotected margin detected
              </span>
            </div>
          </div>
          <ArrowRight size={18} style={{ color: "var(--gold-bright)" }} className="shrink-0" />
        </div>
      </button>

      {/* LOWER SECTION — Tabs: Activity / Follow-up */}
      <section className="reveal reveal-5" data-testid="lower-tabs-section">
        <div className="flex items-center justify-between mb-3">
          <div className="bedrock-segmented" style={{ flex: "0 1 auto" }} data-testid="dash-tabs">
            <button
              type="button"
              onClick={() => setTab("activity")}
              className={`bedrock-segment ${tab === "activity" ? "active" : ""}`}
              data-testid="tab-activity"
            >
              Recent Activity
            </button>
            <button
              type="button"
              onClick={() => setTab("followup")}
              className={`bedrock-segment ${tab === "followup" ? "active" : ""}`}
              data-testid="tab-followup"
            >
              <span className="flex items-center gap-1.5">
                Follow-up
                <span
                  className="font-mono font-bold text-[9.5px] px-1.5 py-0.5 rounded-full"
                  style={{
                    background: tab === "followup" ? "rgba(0,0,0,0.15)" : "rgba(246,70,93,0.18)",
                    color: tab === "followup" ? "#0A0A0B" : "var(--red)",
                  }}
                >
                  {FOLLOWUPS.length}
                </span>
              </span>
            </button>
          </div>
        </div>

        {tab === "activity" && (
          <div className="space-y-2.5" data-testid="activity-list">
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
        )}

        {tab === "followup" && (
          <div className="space-y-2.5" data-testid="followup-list">
            {loading ? (
              <>
                <ActivityRowSkeleton />
                <ActivityRowSkeleton />
                <ActivityRowSkeleton />
              </>
            ) : (
              FOLLOWUPS.map((item) => (
                <FollowupRow key={item.id} item={item} onCall={() => {}} onNudge={() => {}} />
              ))
            )}
          </div>
        )}
      </section>
    </div>
  );
}
