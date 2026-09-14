import Image from "next/image";
import Link from "next/link";
import type { School, Team } from "@/lib/work-experience";
import { ScrollProgress, Stagger } from "../motion";
import styles from "./work-experience.module.css";

const asset = (name: string) => `/figma-assets/${name}`;

export function ProgrammeHeader() {
  return (
    <header className={styles.siteHeader}>
      <ScrollProgress />
      <div className={styles.siteHeaderInner}>
        <div className={styles.partnerMarks}>
          <Link aria-label="Evo Academy home" className={styles.evoMark} href="/">
            <Image alt="Evo Academy" fill sizes="80px" src={asset("menu-logo-1.png")} />
          </Link>
          <a className={styles.ffaMark} href="https://www.futuresforall.org/" rel="noreferrer" target="_blank">
            <Image alt="Futures For All" fill sizes="220px" src={asset("futures-for-all.svg")} unoptimized />
          </a>
          <a className={styles.clarksMark} href="https://www.clarks.com/" rel="noreferrer" target="_blank">
            <Image alt="Clarks" fill sizes="150px" src={asset("clarks.svg")} unoptimized />
          </a>
        </div>

        <nav aria-label="Work Experience 2026" className={styles.primaryNav}>
          <Link href="/work-experience-2026">2026 programme</Link>
          <Link href="/work-experience-2026#schools">Schools</Link>
          <Link href="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}

export function ProgrammeFooter() {
  return (
    <footer className={styles.siteFooter}>
      <Stagger className={styles.siteFooterInner} step={120}>
        <div>
          <p className={styles.footerWordmark}>Evo Academy</p>
          <p className={styles.footerNote}>Work experience, built around real ideas and real collaboration.</p>
        </div>
        <nav aria-label="Programme links" className={styles.footerLinks}>
          <Link href="/">Home</Link>
          <Link href="/work-experience-2026">2026 programme</Link>
          <Link href="/work-experience-2026#schools">Schools</Link>
        </nav>
        <nav aria-label="Social media" className={styles.footerSocials}>
          <a aria-label="Instagram" href="https://www.instagram.com/" rel="noreferrer" target="_blank">
            <Image alt="" height={24} src={asset("svg-18.svg")} unoptimized width={24} />
          </a>
          <a aria-label="YouTube" href="https://www.youtube.com/" rel="noreferrer" target="_blank">
            <Image alt="" height={24} src={asset("svg-03.svg")} unoptimized width={24} />
          </a>
          <a aria-label="LinkedIn" href="https://www.linkedin.com/" rel="noreferrer" target="_blank">
            <Image alt="" height={24} src={asset("svg-02.svg")} unoptimized width={24} />
          </a>
        </nav>
      </Stagger>
    </footer>
  );
}

export function SectionHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <Stagger className={styles.sectionHeading} step={140}>
      <h2 id={id}>{children}</h2>
      <Image alt="" height={35} src={asset("svg-14.svg")} unoptimized width={385} />
    </Stagger>
  );
}

export function SchoolCard({ school }: { school: School }) {
  return (
    <Link className={styles.schoolCard} href={`/work-experience-2026/${school.slug}`}>
      <div className={styles.schoolCardImage}>
        <Image alt={`${school.name} programme week`} fill sizes="(max-width: 767px) 90vw, 45vw" src={school.heroImage} />
        <span className={styles.schoolMonogram}>{school.shortName}</span>
      </div>
      <div className={styles.schoolCardContent}>
        <p>Week {school.week}</p>
        <h3>{school.name}</h3>
        <span>
          {school.studentCount} students · {school.teams.length} teams
        </span>
      </div>
      <span aria-hidden="true" className={styles.cardArrow}>
        ↗
      </span>
    </Link>
  );
}

export function TeamCard({ schoolSlug, team, teamNumber }: { schoolSlug: string; team: Team; teamNumber: number }) {
  const cover = team.slides.find((slide) => slide.type === "image");

  return (
    <Link className={styles.teamCard} href={`/work-experience-2026/${schoolSlug}/${team.slug}`}>
      <div className={styles.teamCardImage}>
        {cover?.type === "image" ? (
          <Image alt={cover.alt} fill sizes="(max-width: 767px) 80vw, 28vw" src={cover.src} />
        ) : null}
      </div>
      <div className={styles.teamCardMeta}>
        <span>Team {String(teamNumber).padStart(2, "0")}</span>
        <h3>{team.name}</h3>
      </div>
    </Link>
  );
}
