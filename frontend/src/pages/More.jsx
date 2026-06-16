import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, ShieldAlert, Settings, FileText, Boxes, Calendar,
  Camera, CreditCard, LifeBuoy, BookOpen, ChevronRight
} from "lucide-react";

const ITEMS = [
  { icon: ShieldAlert, label: "SUBGRADE AI", hint: "Hidden cost intelligence", path: "/subgrade", accent: true },
  { icon: FileText, label: "Quote Pipeline", hint: "All quotes & stages", path: "/quotes" },
  { icon: Boxes, label: "Materials Library", hint: "Suppliers & pricing", path: "/settings" },
  { icon: Calendar, label: "Schedule", hint: "Visits & job calendar", path: "/jobs" },
  { icon: Camera, label: "Site Photos", hint: "Photo library", path: "/jobs" },
  { icon: CreditCard, label: "Invoices", hint: "Coming soon", path: "/settings" },
  { icon: Settings, label: "Settings", hint: "Business & integrations", path: "/settings" },
  { icon: BookOpen, label: "Guides & Templates", hint: "Quoting playbook", path: "/settings" },
  { icon: LifeBuoy, label: "Support", hint: "Help centre", path: "/settings" },
];

export default function More() {
  const navigate = useNavigate();
  return (
    <div className="px-5 pt-12 pb-6" data-testid="more-page">
      <header className="flex items-center justify-between mb-5">
        <button
          data-testid="more-back"
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
        >
          <ArrowLeft size={18} />
        </button>
        <div className="font-display font-semibold text-[15px]">More</div>
        <div style={{ width: 40 }} />
      </header>

      <div className="bedrock-card divide-y" style={{ "--tw-divide-opacity": 1 }}>
        {ITEMS.map((it, idx) => (
          <button
            key={idx}
            onClick={() => navigate(it.path)}
            data-testid={`more-item-${idx}`}
            className="w-full flex items-center justify-between px-4 py-3.5 text-left"
          >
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
  );
}
