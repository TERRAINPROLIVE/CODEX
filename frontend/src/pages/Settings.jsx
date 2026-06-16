import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, User, Building2, MapPin, FileText, CreditCard, Bell,
  ShieldAlert, Boxes, LogOut, ChevronRight, Sparkles
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { USER } from "@/data/mockData";

const GROUPS = [
  {
    title: "Business",
    items: [
      { icon: User, label: "Profile", hint: "John Mitchell" },
      { icon: Building2, label: "Business Details", hint: "ABN, GST" },
      { icon: MapPin, label: "Regions & Suppliers", hint: "Brisbane, QLD" },
      { icon: FileText, label: "Quote Templates", hint: "3 templates" },
    ],
  },
  {
    title: "Quoting & AI",
    items: [
      { icon: ShieldAlert, label: "SUBGRADE AI Settings", hint: "All risks active", accent: true },
      { icon: Boxes, label: "Materials Library", hint: "127 items" },
      { icon: Sparkles, label: "AI Margin Rules", hint: "22% default" },
    ],
  },
  {
    title: "Integrations",
    items: [
      { icon: CreditCard, label: "Xero", hint: "Coming soon" },
      { icon: CreditCard, label: "Stripe Payments", hint: "Coming soon" },
      { icon: Bell, label: "Notifications", hint: "Push, Email" },
    ],
  },
];

export default function Settings() {
  const navigate = useNavigate();

  return (
    <div className="px-5 pt-12 pb-6" data-testid="settings-page">
      <header className="flex items-center justify-between mb-5">
        <button
          data-testid="settings-back"
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
        >
          <ArrowLeft size={18} />
        </button>
        <div className="font-display font-semibold text-[15px]">Settings</div>
        <div style={{ width: 40 }} />
      </header>

      {/* Account banner */}
      <div className="bedrock-card p-5 mb-6 relative top-hairline">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center"
               style={{ background: "linear-gradient(135deg, var(--gold-bright), var(--gold))", color: "#0A0A0B" }}>
            <span className="font-display font-bold text-[15px]">JM</span>
          </div>
          <div>
            <div className="font-display font-bold text-[16px]">{USER.business}</div>
            <div className="text-[11.5px]" style={{ color: "var(--text-muted)" }}>{USER.region} · ABN {USER.abn}</div>
          </div>
        </div>
        <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid var(--border-soft)" }}>
          <Logo size={18} />
          <span className="tag-pill tag-gold">PRO PLAN</span>
        </div>
      </div>

      {GROUPS.map((g) => (
        <div key={g.title} className="mb-6" data-testid={`settings-group-${g.title}`}>
          <div className="text-[10.5px] font-mono uppercase tracking-wider font-semibold mb-2.5"
               style={{ color: "var(--text-faint)" }}>
            {g.title}
          </div>
          <div className="bedrock-card divide-y" style={{ "--tw-divide-opacity": 1 }}>
            {g.items.map((it, idx) => (
              <button key={idx} className="w-full flex items-center justify-between px-4 py-3.5 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center"
                       style={{
                         background: it.accent ? "rgba(240,185,11,0.10)" : "var(--surface-3)",
                         border: `1px solid ${it.accent ? "rgba(240,185,11,0.25)" : "var(--border)"}`,
                       }}>
                    <it.icon size={15} style={{ color: it.accent ? "var(--gold-bright)" : "var(--text)" }} />
                  </div>
                  <div>
                    <div className="text-[14px] font-medium">{it.label}</div>
                    <div className="text-[11.5px]" style={{ color: "var(--text-faint)" }}>{it.hint}</div>
                  </div>
                </div>
                <ChevronRight size={16} style={{ color: "var(--text-faint)" }} />
              </button>
            ))}
          </div>
        </div>
      ))}

      <button className="ghost-btn w-full rounded-xl py-3.5 mt-2 flex items-center justify-center gap-2 text-[13.5px] font-semibold">
        <LogOut size={15} /> Sign out
      </button>

      <div className="text-center text-[11px] font-mono mt-6" style={{ color: "var(--text-faint)" }}>
        BEDROCK · v0.1.0 — Quoting OS for Ground Trades
      </div>
    </div>
  );
}
