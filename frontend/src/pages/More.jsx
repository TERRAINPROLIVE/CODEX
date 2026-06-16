import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, ShieldAlert, Settings as SettingsIcon, FileText, Boxes,
  Calendar, Camera, CreditCard, LifeBuoy, BookOpen, ChevronRight
} from "lucide-react";

const GROUPS = [
  {
    title: "System Intelligence",
    items: [
      { icon: ShieldAlert, label: "SUBGRADE AI", hint: "Hidden cost intelligence", path: "/subgrade", accent: true },
      { icon: FileText, label: "Quote Pipeline", hint: "All quotes & stages", path: "/quotes" },
    ],
  },
  {
    title: "Field & Operations",
    items: [
      { icon: Boxes, label: "Materials Library", hint: "Suppliers & pricing", path: "/settings" },
      { icon: Calendar, label: "Schedule", hint: "Visits & job calendar", path: "/jobs" },
      { icon: Camera, label: "Site Photos", hint: "Photo library", path: "/jobs" },
    ],
  },
  {
    title: "Business Admin",
    items: [
      { icon: CreditCard, label: "Invoices", hint: "Bill clients & track payments", path: "/settings", comingSoon: true },
      { icon: SettingsIcon, label: "Settings", hint: "Business & integrations", path: "/settings" },
      { icon: BookOpen, label: "Guides & Templates", hint: "Quoting playbook", path: "/settings" },
      { icon: LifeBuoy, label: "Support", hint: "Help centre", path: "/settings" },
    ],
  },
];

const DIVIDER = "rgba(255, 255, 255, 0.05)";

export default function More() {
  const navigate = useNavigate();

  return (
    <div className="px-6 pt-12 pb-6" data-testid="more-page">
      <header className="flex items-center justify-between mb-6">
        <button
          data-testid="more-back"
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-strong)" }}
        >
          <ArrowLeft size={18} />
        </button>
        <div className="font-display font-semibold text-[15px]">More</div>
        <div style={{ width: 40 }} />
      </header>

      {GROUPS.map((g, gi) => (
        <section key={g.title} className="mb-7" data-testid={`more-group-${gi}`}>
          {/* Section header */}
          <div className="flex items-center gap-3 mb-3 px-1">
            <span
              className="text-[10px] font-mono uppercase font-semibold tracking-[0.22em]"
              style={{ color: "rgba(255,255,255,0.40)" }}
            >
              {g.title}
            </span>
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.05)" }} />
          </div>

          {/* Card group */}
          <div className="bedrock-card overflow-hidden">
            {g.items.map((it, idx) => (
              <button
                key={it.label}
                onClick={() => !it.comingSoon && navigate(it.path)}
                data-testid={`more-item-${it.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="press-row w-full flex items-center justify-between px-4 py-3.5 text-left"
                style={
                  idx < g.items.length - 1
                    ? { borderBottom: `1px solid ${DIVIDER}` }
                    : undefined
                }
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: it.accent
                        ? "linear-gradient(180deg, rgba(252,213,53,0.15), rgba(240,185,11,0.06))"
                        : "rgba(255,255,255,0.03)",
                      border: `1px solid ${
                        it.accent ? "rgba(252,213,53,0.30)" : "rgba(255,255,255,0.07)"
                      }`,
                    }}
                  >
                    <it.icon
                      size={16}
                      style={{ color: it.accent ? "var(--gold-bright)" : "var(--text)" }}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14.5px] font-semibold leading-tight" style={{ color: "var(--text)" }}>
                      {it.label}
                    </div>
                    <div
                      className="text-[12px] mt-0.5 truncate"
                      style={{ color: "rgba(255,255,255,0.55)" }}
                    >
                      {it.hint}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 pl-2">
                  {it.comingSoon && (
                    <span
                      className="font-mono text-[9px] font-bold tracking-[0.14em] px-2 py-1 rounded-md"
                      style={{
                        background: "transparent",
                        border: "1px solid rgba(252,213,53,0.45)",
                        color: "var(--gold-bright)",
                      }}
                      data-testid="badge-coming-soon"
                    >
                      COMING&nbsp;SOON
                    </span>
                  )}
                  <ChevronRight
                    size={16}
                    style={{ color: "rgba(255,255,255,0.32)" }}
                  />
                </div>
              </button>
            ))}
          </div>
        </section>
      ))}

      <div
        className="text-center text-[11px] font-mono mt-2"
        style={{ color: "rgba(255,255,255,0.32)" }}
      >
        BEDROCK · v0.1.0 — Quoting OS for Ground Trades
      </div>
    </div>
  );
}
