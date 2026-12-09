import { useEffect, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");

// Counts down to `durationMs` from mount and returns "04h : 12m : 45s".
export function useCountdown(durationMs) {
  const [remaining, setRemaining] = useState(durationMs);

  useEffect(() => {
    const end = Date.now() + durationMs;
    const id = setInterval(() => {
      setRemaining(Math.max(0, end - Date.now()));
    }, 1000);
    return () => clearInterval(id);
  }, [durationMs]);

  const total = Math.floor(remaining / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${pad(h)}h : ${pad(m)}m : ${pad(s)}s`;
}
