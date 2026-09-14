"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./home-top.module.css";
import { contactUrl } from "./site-links";

const links = [
  { href: "/for-schools", label: "For Schools" },
  { href: "/for-employers", label: "For Employers" },
  { href: "/our-programmes", label: "Our Programmes" },
  { href: "/our-impact", label: "Our Impact" },
  { href: "/about", label: "About" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className={styles.header} onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        event.currentTarget.querySelector("button")?.focus();
      }
    }}>
      <Link aria-label="Evo Academy — home" className={styles.logo} href="/">
        <Image alt="Evo Academy" fill loading="eager" sizes="(max-width: 767px) 46px, 81px" src="/figma-assets/menu-logo-1.png" />
      </Link>
      <button aria-controls="main-navigation" aria-expanded={open} className={styles.menuToggle} onClick={() => setOpen(!open)} type="button">
        {open ? "Close" : "Menu"}<span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <nav aria-label="Main navigation" className={`${styles.navigation} ${open ? styles.navigationOpen : ""}`} id="main-navigation">
        {links.map(({ href, label }) => (
          <Link aria-current={pathname === href ? "page" : undefined} href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>
        ))}
      </nav>
      <a className={`${styles.button} ${styles.headerCta}`} href={contactUrl}>Get in touch</a>
    </header>
  );
}
