"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { processSteps } from "../site-data";

// "How we work": a list of steps on the left and the chosen step in detail on the right.
export default function ProcessStepper() {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function go(next: number, focus = false) {
    if (next < 0 || next >= processSteps.length || next === active) return;
    setActive(next);
    setSwapping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setShown(next); setSwapping(false); }, 280);
    if (focus) tabs.current[next]?.focus();
  }

  function onKey(event: KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") { event.preventDefault(); go(active + 1, true); }
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") { event.preventDefault(); go(active - 1, true); }
  }

  const step = processSteps[shown];
  const last = active === processSteps.length - 1;

  return (
    <div className="pstep">
      <div className="pstep-list" role="tablist" aria-label="Process steps" onKeyDown={onKey}>
        {processSteps.map((item, index) => (
          <button
            key={item.title}
            ref={(el) => { tabs.current[index] = el; }}
            role="tab"
            id={`pstep-tab-${index}`}
            aria-selected={index === active}
            aria-controls="pstep-panel"
            tabIndex={index === active ? 0 : -1}
            className={index === active ? "is-on" : index < active ? "is-done" : undefined}
            onClick={() => go(index)}
          >
            <span>{index < active ? <Check size={14} /> : `0${index + 1}`}</span>{item.title}
          </button>
        ))}
      </div>
      <div className={swapping ? "pstep-panel is-swapping" : "pstep-panel"} id="pstep-panel" role="tabpanel" aria-labelledby={`pstep-tab-${active}`}>
        <div className="pstep-main">
          <div className="pstep-num">0{shown + 1}</div>
          <h3>{step.title}</h3>
          <p>{step.detail}</p>
          <ul>{step.points.map((point) => <li key={point}><Check size={15} /> {point}</li>)}</ul>
        </div>
        <div className="pstep-get">
          <p className="pstep-label">What you get</p>
          {step.gets.map((item) => <div key={item}>{item}<ArrowUpRight size={15} /></div>)}
        </div>
        <div className="pstep-bar"><b style={{ width: `${((active + 1) / processSteps.length) * 100}%` }}></b></div>
        <div className="pstep-nav">
          <button className="button button-ghost" onClick={() => go(active - 1)} disabled={active === 0}>
            <ArrowLeft size={16} /> {active > 0 ? processSteps[active - 1].title : "Back"}
          </button>
          <span className="pstep-label">Step {active + 1} of {processSteps.length}</span>
          {last
            ? <Link className="button button-accent" href="/contact">Start a project <ArrowUpRight size={16} /></Link>
            : <button className="button button-light" onClick={() => go(active + 1)}>{processSteps[active + 1].title} <ArrowRight size={16} /></button>}
        </div>
      </div>
    </div>
  );
}
