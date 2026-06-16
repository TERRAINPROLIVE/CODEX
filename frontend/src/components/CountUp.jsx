import React, { useEffect, useRef, useState } from "react";

/**
 * Animated count-up. Eases out cubic so the number lands smoothly.
 * Honors prefers-reduced-motion.
 */
export function useCountUp(target, duration = 1100, deps = []) {
  const [value, setValue] = useState(0);
  const startRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(target);
      return;
    }
    cancelAnimationFrame(rafRef.current);
    startRef.current = null;
    const tick = (ts) => {
      if (!startRef.current) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration, ...deps]);

  return value;
}

export function CountUp({ value, prefix = "", suffix = "", decimals = 0, className, duration = 1100 }) {
  const v = useCountUp(value, duration);
  const display = decimals === 0
    ? Math.round(v).toLocaleString("en-AU")
    : v.toLocaleString("en-AU", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span className={className} data-testid="count-up">
      {prefix}{display}{suffix}
    </span>
  );
}
