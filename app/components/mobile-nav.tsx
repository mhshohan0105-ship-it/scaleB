"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { navItems } from "../site-data";

// Phone menu: closes on its own after a link is tapped, on a tap outside it, or on Escape.
export default function MobileNav() {
  const menu = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const close = () => menu.current?.removeAttribute("open");

  useEffect(() => { close(); }, [pathname]);

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details className="mobile-nav" ref={menu}>
      <summary aria-label="Open navigation menu"><span></span><span></span></summary>
      <nav aria-label="Mobile navigation">
        {navItems.map((item) => <Link href={item.href} key={item.href} onClick={close}>{item.label}</Link>)}
        <Link href="/contact" onClick={close}>Let&apos;s talk <ArrowUpRight size={16} /></Link>
      </nav>
    </details>
  );
}
