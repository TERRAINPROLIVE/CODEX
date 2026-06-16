import React, { useEffect, useState } from "react";

/**
 * BEDROCK Live Terminal Bar — thin strip mimicking a commodities/weather feed.
 * Cycles through live data points the way TradingView/Bloomberg tickers do.
 */
const ITEMS = [
  { k: "BNE", v: "28°C", t: "weather" },
  { k: "RAIN 7d", v: "18%", t: "weather", tone: "warn" },
  { k: "STEEL", v: "+0.4%", t: "commodity", tone: "up" },
  { k: "DIESEL", v: "$1.82/L", t: "fuel" },
  { k: "20MPa", v: "$245/m³", t: "concrete" },
  { k: "SAND", v: "$58/T", t: "agg" },
  { k: "ROAD BASE", v: "$42/T", t: "agg" },
  { k: "CRANE HIRE", v: "↑ 2.1%", t: "hire", tone: "up" },
];

export default function TerminalBar() {
  const [now, setNow] = useState(() => formatTime(new Date()));

  useEffect(() => {
    const id = setInterval(() => setNow(formatTime(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="flex items-center gap-3 px-3 py-1.5 mb-4 rounded-lg overflow-hidden relative"
      style={{
        background: "linear-gradient(180deg, #0E0E12 0%, #0A0A0B 100%)",
        border: "1px solid var(--border-soft)",
      }}
      data-testid="terminal-bar"
    >
      {/* Live dot + time */}
      <div className="flex items-center gap-1.5 shrink-0">
        <span
          className="w-1.5 h-1.5 rounded-full pulse-dot"
          style={{ background: "var(--green)", boxShadow: "0 0 6px var(--green)" }}
        />
        <span className="font-mono text-[10px] tracking-wider" style={{ color: "var(--green)" }}>
          LIVE
        </span>
      </div>

      <span className="w-px h-3" style={{ background: "var(--border)" }} />

      <span className="font-mono text-[10px] tracking-wider shrink-0" style={{ color: "var(--text-muted)" }}>
        {now}
      </span>

      <span className="w-px h-3" style={{ background: "var(--border)" }} />

      {/* Marquee ticker */}
      <div className="flex-1 overflow-hidden relative" style={{ maskImage: "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)", WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)" }}>
        <div className="flex gap-5 ticker-track whitespace-nowrap">
          {[...ITEMS, ...ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-1.5 font-mono text-[10px]">
              <span style={{ color: "var(--text-faint)" }} className="tracking-wider">
                {item.k}
              </span>
              <span
                style={{
                  color:
                    item.tone === "up"
                      ? "var(--green)"
                      : item.tone === "warn"
                      ? "var(--amber)"
                      : "var(--text)",
                }}
              >
                {item.v}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function formatTime(d) {
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss} AEST`;
}
