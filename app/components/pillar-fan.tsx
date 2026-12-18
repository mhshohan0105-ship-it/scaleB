"use client";

import type { CSSProperties, PointerEvent } from "react";
import { ChartNoAxesCombined, CodeXml, PenTool, Target } from "lucide-react";
import { stats } from "../site-data";

const icons = [Target, PenTool, CodeXml, ChartNoAxesCombined];

// Tilts a card toward the cursor; the resting fan angles live in CSS.
function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  card.style.setProperty("--rx", `${(-y * 14).toFixed(2)}deg`);
  card.style.setProperty("--ry", `${(x * 18).toFixed(2)}deg`);
  card.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
  card.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
}

function reset(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  ["--rx", "--ry", "--gx", "--gy"].forEach((name) => card.style.removeProperty(name));
}

export default function PillarFan() {
  return (
    <div className="pfan">
      {stats.map((stat, index) => {
        const Icon = icons[index] ?? Target;
        const num = String(index + 1).padStart(2, "0");
        return (
          <article className="pcard" key={stat.value} tabIndex={0} style={{ "--i": index } as CSSProperties} onPointerMove={tilt} onPointerLeave={reset}>
            <span className="pcard-shine" aria-hidden="true"></span>
            <span className="pcard-num" aria-hidden="true">{num}</span>
            <span className="pcard-icon"><Icon size={36} strokeWidth={1.6} /></span>
            <div>
              <small>{num} · Pillar</small>
              <h3>{stat.value}</h3>
              <p>{stat.label}. {stat.detail}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
