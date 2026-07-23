"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

export function ProximityDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [signalX, setSignalX] = useState(78);
  const [progress, setProgress] = useState(0); // 0..1 signal travel
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setSignalX(342);
      setProgress(1);
      setVerified(true);
      return;
    }
    const controls = animate(0, 1, {
      duration: 1.4,
      delay: 0.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (t) => {
        setProgress(t);
        setSignalX(78 + (342 - 78) * t);
      },
      onComplete: () => setVerified(true),
    });
    return () => controls.stop();
  }, [inView, reduce]);

  return (
    <div ref={ref} className="card rounded-[20px] p-[30px] shadow-[var(--shadow-soft)]">
      <div className="mb-1.5 flex justify-between">
        <span className="mono-label text-[11.5px]">Staff device</span>
        <span className="mono-label text-[11.5px]">Patient wearable</span>
      </div>

      <svg viewBox="0 0 420 200" role="img" aria-hidden="true" className="block h-auto w-full">
        <line
          x1="78" y1="118" x2="342" y2="118"
          stroke={verified ? "#1C7FC4" : "#E4E9F0"}
          strokeWidth="2"
          strokeDasharray={verified ? "0" : "5 6"}
        />
        {/* proximity rings */}
        {[26, 42, 58].map((r) => (
          <motion.circle
            key={r}
            cx="342" cy="118" r={r} fill="none" stroke="#1C7FC4" strokeWidth="1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: verified ? 0.5 : 0 }}
            transition={{ duration: 0.5 }}
          />
        ))}
        {/* staff tablet */}
        <g>
          <rect x="44" y="86" width="52" height="66" rx="7" fill="#FFFFFF" stroke="#132E4B" strokeWidth="2" />
          <rect x="52" y="96" width="36" height="4" rx="2" fill="#1C7FC4" />
          <rect x="52" y="106" width="28" height="3" rx="1.5" fill="#C7D0D3" />
          <rect x="52" y="114" width="32" height="3" rx="1.5" fill="#C7D0D3" />
          <circle cx="70" cy="140" r="6" fill="none" stroke="#C7D0D3" strokeWidth="2" />
        </g>
        {/* patient wearable */}
        <g>
          <circle cx="342" cy="118" r="16" fill="#FFFFFF" stroke="#132E4B" strokeWidth="2" />
          <path d="M342 86 a30 40 0 0 1 0 64" fill="none" stroke="#132E4B" strokeWidth="2" opacity="0.35" />
          <path d="M342 86 a30 40 0 0 0 0 64" fill="none" stroke="#132E4B" strokeWidth="2" opacity="0.35" />
          <circle cx="342" cy="118" r="5" fill="#1C7FC4" />
        </g>
        {/* travelling signal */}
        <circle cx={signalX} cy="118" r="4" fill="#1C7FC4" opacity={progress > 0.02 && progress < 0.98 ? 1 : 0} />
      </svg>

      <div
        className={`mt-5 flex items-center justify-center gap-2.5 rounded-[9px] border p-3 font-mono text-[13px] font-medium transition-colors duration-500 ${
          verified
            ? "border-blue/35 bg-blue/[0.09] text-blue-deep"
            : "border-hairline bg-bg text-muted"
        }`}
        role="status"
      >
        <Icon
          name="check"
          strokeWidth={2.5}
          className={`h-[18px] w-[18px] transition-all duration-300 ${verified ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
        />
        <span>{verified ? "In range — observation verified & logged" : "Out of range — check cannot be logged"}</span>
      </div>
    </div>
  );
}
