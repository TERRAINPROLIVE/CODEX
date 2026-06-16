import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Home, FileText, HardHat, Users, MoreHorizontal, Plus } from "lucide-react";

const NAV = [
  { id: "home", icon: Home, label: "Home", path: "/" },
  { id: "quotes", icon: FileText, label: "Quotes", path: "/quotes" },
  { id: "spacer", label: "" },
  { id: "jobs", icon: HardHat, label: "Jobs", path: "/jobs" },
  { id: "clients", icon: Users, label: "Clients", path: "/clients" },
  { id: "more", icon: MoreHorizontal, label: "More", path: "/more" },
];

export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const hideChrome = location.pathname === "/new-quote";

  return (
    <div className="mobile-shell" data-testid="app-shell">
      <main className={`relative ${hideChrome ? "pb-6" : "pb-32"}`} data-testid="main-content">
        {children}
      </main>

      {!hideChrome && (
        <>
          {/* Floating gold FAB — quick quote */}
          <button
            aria-label="New Quote"
            data-testid="fab-new-quote"
            className="fab"
            onClick={() => navigate("/new-quote")}
          >
            <Plus className="lucide" size={26} strokeWidth={2.5} />
          </button>

          {/* Bottom nav */}
          <nav
            data-testid="bottom-nav"
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40"
            style={{
              background: "linear-gradient(180deg, rgba(8,8,10,0.0) 0%, rgba(8,8,10,0.92) 40%, rgba(8,8,10,0.98) 100%)",
              backdropFilter: "blur(28px) saturate(140%)",
              WebkitBackdropFilter: "blur(28px) saturate(140%)",
              borderTop: "1px solid var(--border-strong)",
            }}
          >
            <div className="grid grid-cols-5 px-2 pt-2.5 pb-5">
              {NAV.map((item, idx) => {
                if (item.id === "spacer") return <div key="spacer" />;
                const Icon = item.icon;
                const active = location.pathname === item.path;
                return (
                  <button
                    key={item.id}
                    data-testid={`nav-${item.id}`}
                    onClick={() => navigate(item.path)}
                    className={`nav-btn flex flex-col items-center justify-center gap-1 py-1 ${active ? "active" : ""}`}
                    style={{ color: active ? "var(--gold-bright)" : "var(--text-faint)" }}
                  >
                    <span className="nav-pill" />
                    <Icon className="lucide" size={21} strokeWidth={active ? 2.4 : 1.75} />
                    <span className="text-[10.5px] font-medium tracking-wide">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
