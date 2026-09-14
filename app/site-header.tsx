"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./home-top.module.css";
import { ScrollProgress } from "./motion";
import { contactUrl } from "./site-links";

const links = [
  { href: "/for-schools", label: "For Schools" },
  { href: "/for-employers", label: "For Employers" },
  { href: "/our-programmes", label: "Our Programmes" },
  { href: "/our-impact", label: "Our Impact" },
  { href: "/about", label: "About" },
];

const DOCK_AT = 140;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [docked, setDocked] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [height, setHeight] = useState(0);
  const shellRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Dock the bar once the hero is behind us, then tuck it away while the reader
  // is heading down the page and bring it back the moment they scroll up.
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    let frame = 0;
    let lastY = window.scrollY;

    // Only measure while the bar is still in flow — that is the gap the spacer
    // has to fill, and re-measuring a docked (shorter) bar would shift the page.
    const measure = () => {
      if (window.scrollY > DOCK_AT) return;
      setHeight(shell.offsetHeight);
    };

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const isDocked = y > DOCK_AT;
      setDocked(isDocked);
      setHidden(isDocked && y > lastY && y - lastY > 4 && y > DOCK_AT * 2);
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Never hide the bar while the mobile menu is open.
  const tucked = hidden && !open;

  return (
    <>
      <ScrollProgress />
      <div
        className={`${styles.headerShell} ${docked ? styles.headerDocked : ""} ${tucked ? styles.headerHidden : ""}`}
        ref={shellRef}
      >
        <header
          className={styles.header}
          onKeyDown={(event) => {
            if (open && event.key === "Escape") {
              setOpen(false);
              event.currentTarget.querySelector("button")?.focus();
            }
          }}
        >
          <Link aria-label="Evo Academy — home" className={styles.logo} href="/">
            <Image alt="Evo Academy" fill loading="eager" sizes="(max-width: 767px) 46px, 81px" src="/figma-assets/menu-logo-1.png" />
          </Link>
          <button aria-controls="main-navigation" aria-expanded={open} className={styles.menuToggle} onClick={() => setOpen(!open)} type="button">
            {open ? "Close" : "Menu"}<span aria-hidden="true">{open ? "−" : "+"}</span>
          </button>
          <nav aria-label="Main navigation" className={`${styles.navigation} ${open ? styles.navigationOpen : ""}`} id="main-navigation">
            <div className={styles.navInner}>
              {links.map(({ href, label }) => (
                <Link aria-current={pathname === href ? "page" : undefined} href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>
              ))}
            </div>
          </nav>
          <a className={`${styles.button} ${styles.headerCta}`} href={contactUrl}>Get in touch</a>
        </header>
      </div>
      {docked ? <div aria-hidden="true" className={styles.headerSpacer} style={{ height }} /> : null}
    </>
  );
}
