"use client";
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { navLinks } from "./navLinks";

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  return (
    <header className="mast" onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        close();
        menu.current?.focus();
      }}>
      <div className="wrap">
        <Link href="/" className="word" onClick={close}>
          <Image src="/mark.svg" width={38} height={38} alt="" />
          CompEngSoc
        </Link>
        <button ref={menu} className="menuBtn" aria-label="Menu" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 8h18M3 16h18"} />
          </svg>
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? "open" : undefined}>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? "page" : undefined} onClick={close}>
              {l.label}
            </Link>
          ))}
          <Link href="/#contact" className="btn" onClick={close}>Join us</Link>
        </nav>
      </div>
    </header>
  );
}
