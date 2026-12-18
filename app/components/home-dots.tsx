"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "insider", label: "Insider" },
  { id: "estimate", label: "Estimate" },
  { id: "start", label: "Contact" },
];

// A small map of the home page on the right edge, so visitors always know where they are.
export default function HomeDots() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="home-dots" aria-label="Page sections">
      {sections.map(({ id, label }) => (
        <a key={id} href={`#${id}`} className={active === id ? "is-on" : undefined} aria-current={active === id ? "true" : undefined}>
          <span>{label}</span><i></i>
        </a>
      ))}
    </nav>
  );
}
