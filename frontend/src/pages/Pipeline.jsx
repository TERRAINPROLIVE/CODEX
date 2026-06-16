import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldAlert, ChevronRight, FilePlus2 } from "lucide-react";
import { QUOTES } from "@/data/mockData";
import { EmptyState } from "@/components/Skeleton";

const fmt = (n) => `$${n.toLocaleString("en-AU")}`;

const STAGES = [
  { id: "all", label: "All" },
  { id: "draft", label: "Draft" },
  { id: "sent", label: "Sent" },
  { id: "awaiting", label: "Awaiting" },
  { id: "followup", label: "Follow Up" },
  { id: "approved", label: "Approved" },
  { id: "lost", label: "Lost" },
];

const STAGE_TAG = {
  draft: { cls: "tag-mute", label: "DRAFT" },
  sent: { cls: "tag-amber", label: "SENT" },
  awaiting: { cls: "tag-amber", label: "AWAITING" },
  followup: { cls: "tag-red", label: "FOLLOW UP" },
  approved: { cls: "tag-green", label: "APPROVED" },
};

const RISK_TAG = {
  high: { cls: "tag-red", label: "HIGH RISK" },
  medium: { cls: "tag-amber", label: "MEDIUM" },
  low: { cls: "tag-green", label: "LOW" },
  none: null,
};

export default function Pipeline() {
  const navigate = useNavigate();
  const [stage, setStage] = useState("all");
  const list = stage === "all" ? QUOTES : QUOTES.filter((q) => q.stage === stage);
  const totalValue = list.reduce((s, q) => s + q.amount, 0);

  return (
    <div className="px-5 pt-12 pb-6" data-testid="pipeline-page">
      <header className="flex items-center justify-between mb-5">
        <button
          data-testid="pipeline-back"
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
        >
          <ArrowLeft size={18} />
        </button>
        <div className="font-display font-semibold text-[15px]">Quote Pipeline</div>
        <div style={{ width: 40 }} />
      </header>

      <div className="bedrock-card p-4 mb-5 relative top-hairline">
        <div className="text-[10.5px] font-mono uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
          Pipeline Value
        </div>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="font-mono font-bold text-[26px]" style={{ color: "var(--gold-bright)" }}>{fmt(totalValue)}</span>
          <span className="text-[12px] font-mono" style={{ color: "var(--green)" }}>+8.2%</span>
        </div>
        <div className="text-[11.5px] mt-1" style={{ color: "var(--text-muted)" }}>
          Across {list.length} active quote{list.length === 1 ? "" : "s"}
        </div>
      </div>

      <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar pb-1">
        {STAGES.map((s) => {
          const active = stage === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setStage(s.id)}
              data-testid={`pipeline-filter-${s.id}`}
              className="px-3.5 py-2 rounded-full text-[12px] font-semibold whitespace-nowrap"
              style={{
                background: active ? "var(--gold)" : "var(--surface-2)",
                color: active ? "#0A0A0B" : "var(--text-muted)",
                border: `1px solid ${active ? "var(--gold)" : "var(--border)"}`,
              }}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      {list.length === 0 ? (
        <div className="bedrock-card mt-2" data-testid="pipeline-empty">
          <EmptyState
            title={emptyCopy(stage).title}
            subtitle={emptyCopy(stage).subtitle}
            action={
              <button
                onClick={() => navigate("/new-quote")}
                className="gold-btn rounded-xl py-3 px-5 text-[13px] font-semibold flex items-center gap-2"
                data-testid="pipeline-empty-cta"
              >
                <FilePlus2 size={15} strokeWidth={2.5} />
                Start a new quote
              </button>
            }
          />
        </div>
      ) : (
        <div className="space-y-2">
          {list.map((q) => {
            const stageTag = STAGE_TAG[q.stage];
            const riskTag = RISK_TAG[q.risk];
            return (
              <div key={q.id} className="bedrock-card hover-lift p-4" data-testid={`pipeline-row-${q.id}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono font-semibold text-[11.5px] shrink-0" style={{ color: "var(--gold-bright)" }}>{q.id}</span>
                    <span className={`tag-pill ${stageTag.cls} shrink-0`}>{stageTag.label}</span>
                  </div>
                  <span className="font-mono text-[10.5px] shrink-0" style={{ color: "var(--text-faint)" }}>{q.age}</span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-2 min-w-0">
                  <div className="font-display font-semibold text-[14.5px] truncate min-w-0">{q.client}</div>
                  <span className="font-mono font-semibold text-[15px] shrink-0" style={{ color: "var(--gold-bright)" }}>{fmt(q.amount)}</span>
                </div>
                {riskTag && (
                  <div className="flex items-center justify-between mt-3 pt-3"
                       style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="flex items-center gap-1.5">
                      <ShieldAlert size={13} style={{ color: "var(--text-faint)" }} />
                      <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>Subgrade AI:</span>
                      <span className={`tag-pill ${riskTag.cls}`}>{riskTag.label}</span>
                    </div>
                    <ChevronRight size={15} style={{ color: "var(--text-faint)" }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function emptyCopy(stage) {
  switch (stage) {
    case "draft":
      return {
        title: "No drafts in progress",
        subtitle: "Drafts let you save a quote and finish it later — start one onsite and tap save.",
      };
    case "sent":
      return {
        title: "Nothing sent yet",
        subtitle: "Once you send a quote, it'll live here until the client accepts or declines.",
      };
    case "awaiting":
      return {
        title: "All clear",
        subtitle: "No quotes waiting on the client right now. Send a fresh one to grow your pipeline.",
      };
    case "followup":
      return {
        title: "No follow-ups needed",
        subtitle: "Quotes sitting longer than 5 days will appear here so they don't slip.",
      };
    case "approved":
      return {
        title: "No approved quotes yet",
        subtitle: "Approved quotes convert to jobs automatically. Send your first quote to get rolling.",
      };
    case "lost":
      return {
        title: "No lost quotes",
        subtitle: "When a quote doesn't win, it'll show here so SUBGRADE AI can learn from it.",
      };
    default:
      return {
        title: "Pipeline is empty",
        subtitle: "Create your first quote and watch it move through every stage.",
      };
  }
}
