"use client";

import { useEffect, useState } from "react";
import ClickSoundProvider from "./ClickSoundProvider";

interface Burst {
  id: number;
  x: number;
  y: number;
}

const ANGLES =[0, 60, 120, 180, 240, 300];

export default function ClickRipple() {
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    const handlePointerDown: (e: PointerEvent) => void = (e) => {
      const id = Date.now() + Math.random();
      setBursts((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);

      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 450);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
      <button className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        
      {bursts.map((burst) => (
        <svg
          key={burst.id}
          width="20"
          height="20"
          viewBox="-32 -32 64 64"
          style={{ left: burst.x, top: burst.y }}
          className="absolute -translate-x-1/2 -translate-y-1/2 overflow-visible"
        >
          {ANGLES.map((angle) => (
            <line
              key={angle}
              x1="0"
              y1="-10"
              x2="0"
              y2="-24"
              stroke="white"
              strokeWidth="3.5"
              strokeLinecap="round"
              transform={`rotate(${angle})`}
              className="animate-spark-ray"
            />
          ))}
        </svg>
      ))}
    </button>
  );
}
