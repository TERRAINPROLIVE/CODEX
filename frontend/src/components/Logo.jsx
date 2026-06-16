import React from "react";

// BEDROCK brand mark — geological strata layers + gold accent
export function Logo({ size = 22 }) {
  return (
    <div className="flex items-center gap-2" data-testid="brand-logo">
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="6" width="26" height="3.2" rx="1" fill="#FCD535" />
        <rect x="3" y="12" width="22" height="3.2" rx="1" fill="#F0B90B" opacity="0.85" />
        <rect x="3" y="18" width="26" height="3.2" rx="1" fill="#8B8B92" opacity="0.7" />
        <rect x="3" y="24" width="18" height="3.2" rx="1" fill="#5A5A62" opacity="0.55" />
      </svg>
      <span className="font-display font-bold tracking-tight text-[17px] text-white">
        BED<span style={{ color: "var(--gold-bright)" }}>R</span>OCK
      </span>
    </div>
  );
}

export function LogoMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="3" y="6" width="26" height="3.2" rx="1" fill="#FCD535" />
      <rect x="3" y="12" width="22" height="3.2" rx="1" fill="#F0B90B" opacity="0.85" />
      <rect x="3" y="18" width="26" height="3.2" rx="1" fill="#8B8B92" opacity="0.7" />
      <rect x="3" y="24" width="18" height="3.2" rx="1" fill="#5A5A62" opacity="0.55" />
    </svg>
  );
}
