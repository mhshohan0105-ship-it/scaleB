"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Clapperboard, Cloud, CodeXml, Cpu, Megaphone, PenTool, ShieldCheck, Smartphone } from "lucide-react";
import { services } from "../site-data";

const icons = [CodeXml, PenTool, Smartphone, Cloud, Cpu, ShieldCheck, Megaphone, Clapperboard];
const short = ["Custom software", "Product design", "Web and mobile", "Cloud", "AI and automation", "Quality and security", "Marketing", "Content"];
const total = String(services.length).padStart(2, "0");
const radius = 40;

function point(index: number) {
  const a = ((-90 + index * (360 / services.length)) * Math.PI) / 180;
  return { x: 50 + radius * Math.cos(a), y: 50 + radius * Math.sin(a) };
}

// A wavy S curve from the centre logo to a planet, in a 100 x 100 box.
function threadPath(index: number) {
  const t = point(index);
  const dx = t.x - 50;
  const dy = t.y - 50;
  const len = Math.hypot(dx, dy);
  const nx = -dy / len;
  const ny = dx / len;
  const bend = 12;
  const c1 = { x: 50 + dx * 0.3 + nx * bend, y: 50 + dy * 0.3 + ny * bend };
  const c2 = { x: 50 + dx * 0.55 - nx * bend * 1.2, y: 50 + dy * 0.55 - ny * bend * 1.2 };
  const m = { x: 50 + dx * 0.7, y: 50 + dy * 0.7 };
  const c3 = { x: 50 + dx * 0.82 + nx * bend * 0.6, y: 50 + dy * 0.82 + ny * bend * 0.6 };
  const f = (p: { x: number; y: number }) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
  return `M50 50 C${f(c1)} ${f(c2)} ${f(m)} S${f(c3)} ${f(t)}`;
}

export default function ServiceOrbit() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((value) => (value + 1) % services.length), 5000);
    return () => window.clearInterval(id);
  }, [touched]);

  const pick = (index: number) => { setTouched(true); setActive(index); };
  const service = services[active];
  const Icon = icons[active] ?? CodeXml;
  const d = threadPath(active);

  return (
    <div className="orbit-wrap">
      <div className="orbit" role="tablist" aria-label="Services">
        <span className="orbit-ring orbit-ring-outer" aria-hidden="true"></span>
        <span className="orbit-ring orbit-ring-inner" aria-hidden="true"></span>
        <svg className="orbit-thread" viewBox="0 0 100 100" aria-hidden="true">
          <g key={active}>
            <path className="orbit-thread-glow" d={d} pathLength={1} />
            <path className="orbit-thread-line" d={d} pathLength={1} />
            <path className="orbit-thread-flow" d={d} pathLength={1} />
            <circle className="orbit-thread-spark" r="1.3">
              <animateMotion dur="1.6s" repeatCount="indefinite" path={d} />
            </circle>
          </g>
        </svg>
        <div className="orbit-core" aria-hidden="true">
          <Image className="theme-dark-only" src="/scaleb-logo-light.png" alt="" width={1599} height={371} sizes="160px" />
          <Image className="theme-light-only" src="/scaleb-logo-dark.png" alt="" width={1599} height={371} sizes="160px" />
        </div>
        {services.map((item, index) => {
          const p = point(index);
          const NodeIcon = icons[index] ?? CodeXml;
          const on = index === active;
          return (
            <button
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="orbit-detail"
              className={`orbit-node${on ? " is-on" : ""}`}
              key={item.title}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              onClick={() => pick(index)}
              onMouseEnter={() => pick(index)}
            >
              <span className="orbit-planet"><NodeIcon size={22} strokeWidth={1.7} /></span>
              <span className="orbit-label">{short[index]}</span>
            </button>
          );
        })}
      </div>

      <div className="x-glass orbit-detail" id="orbit-detail" role="tabpanel" aria-live="polite">
        <div className="orbit-detail-in" key={active}>
          <div className="orbit-detail-top">
            <span className="orbit-detail-icon"><Icon size={26} strokeWidth={1.6} /></span>
            <span className="x-num">{String(active + 1).padStart(2, "0")} / {total}</span>
          </div>
          <h3>{service.title.replace(" & ", " and ")}</h3>
          <p>{service.description}</p>
          <ul>{service.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </div>
        <div className="orbit-detail-foot">
          <div className="orbit-dots">
            {services.map((item, index) => (
              <button type="button" key={item.title} className={index === active ? "is-on" : ""} aria-label={`Show ${short[index]}`} onClick={() => pick(index)}></button>
            ))}
          </div>
          <Link className="button button-accent" href="/services">Explore <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </div>
  );
}
