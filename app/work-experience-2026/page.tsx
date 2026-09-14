import type { Metadata } from "next";
import Image from "next/image";
import { ProgrammeFooter, ProgrammeHeader, SchoolCard, SectionHeading } from "./components";
import { workExperienceProgramme } from "@/lib/work-experience";
import styles from "./work-experience.module.css";
import ProgrammeFilm from "./programme-film";
import { CountUp, Reveal, Stagger } from "../motion";

export const metadata: Metadata = {
  title: "Work Experience 2026 | Evo Academy",
  description: "Explore six weeks, six schools and 35 teams from the Evo Academy 2026 work experience programme.",
};

const stages = [
  ["01", "Discover"],
  ["02", "Create"],
  ["03", "Build"],
  ["04", "Showcase"],
];

export default function WorkExperience2026Page() {
  const programme = workExperienceProgramme;

  return (
    <main className={styles.page}>
      <div className={styles.pageLayer}>
        <ProgrammeHeader />

        <section className={styles.overviewHero}>
          <div className={styles.overviewHeroInner}>
            <p className={styles.overviewEyebrow}>Evo Academy · Futures For All · Clarks</p>
            <h1>
              Work Experience <span>2026</span>
            </h1>
            <p className={styles.overviewLead}>{programme.description}</p>
            <div className={styles.heroActions}>
              <a className={styles.heroButton} href="#video">Watch video</a>
              <a className={`${styles.heroButton} ${styles.heroButtonSecondary}`} href="#schools">See work</a>
            </div>
            <Reveal aria-hidden="true" className={styles.overviewSticker} delay={420} rotate="9.8deg" variant="pop">
              <Image alt="" height={378} priority src="/figma-assets/sticker-computer.png" width={412} />
            </Reveal>

            <Stagger aria-label="Programme totals" className={styles.programmeStats} delay={300} step={130}>
              <div className={styles.programmeStat}>
                <strong><CountUp value={6} /></strong>
                <span>Weeks</span>
              </div>
              <div className={styles.programmeStat}>
                <strong><CountUp value={programme.schoolCount} /></strong>
                <span>Schools</span>
              </div>
              <div className={styles.programmeStat}>
                <strong><CountUp duration={1800} value={programme.studentCount} /></strong>
                <span>Students</span>
              </div>
            </Stagger>
          </div>
        </section>

        <section aria-labelledby="video-heading" className={styles.filmSection} id="video">
          <div className={styles.sectionInner}>
            <SectionHeading id="video-heading">Work experience in action</SectionHeading>
            <Reveal variant="pop">
              <ProgrammeFilm />
            </Reveal>
            <a className={styles.filmLink} href="https://www.youtube.com/watch?v=yK3cG6k9e2Y" rel="noreferrer" target="_blank">
              Watch on YouTube <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section aria-labelledby="schools-heading" className={styles.schoolsSection} id="schools">
          <div className={styles.sectionInner}>
            <SectionHeading id="schools-heading">Six schools</SectionHeading>
            <Stagger className={styles.schoolGrid} step={110}>
              {programme.schools.map((school) => (
                <SchoolCard key={school.slug} school={school} />
              ))}
            </Stagger>
          </div>
        </section>

        <section className={styles.programmeOverview}>
          <div className={styles.sectionInner}>
            <Stagger className={styles.programmeOverviewCopy} step={130}>
              <h2>One school. One week. Five or six teams.</h2>
              <p>
                Each week follows the same creative rhythm: understand a live brief, develop an original response,
                make the idea tangible and share it with an audience. The result is a portfolio of work that belongs
                to the students who made it.
              </p>
            </Stagger>
            <Stagger aria-label="Programme stages" className={styles.programmeStages} step={120} variant="pop">
              {stages.map(([number, label]) => (
                <article className={styles.programmeStage} key={number}>
                  <span>{number}</span>
                  <h3>{label}</h3>
                </article>
              ))}
            </Stagger>
          </div>
        </section>

        <ProgrammeFooter />
      </div>
    </main>
  );
}
