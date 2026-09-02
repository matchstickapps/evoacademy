import type { Metadata } from "next";
import Image from "next/image";
import { ProgrammeFooter, ProgrammeHeader, SchoolCard, SectionHeading } from "./components";
import { workExperienceProgramme } from "@/lib/work-experience";
import styles from "./work-experience.module.css";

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
            <Image
              alt=""
              className={styles.overviewSticker}
              height={378}
              priority
              src="/figma-assets/sticker-computer.png"
              width={412}
            />

            <div aria-label="Programme totals" className={styles.programmeStats}>
              <div className={styles.programmeStat}>
                <strong>6</strong>
                <span>Weeks</span>
              </div>
              <div className={styles.programmeStat}>
                <strong>{programme.schoolCount}</strong>
                <span>Schools</span>
              </div>
              <div className={styles.programmeStat}>
                <strong>{programme.studentCount}</strong>
                <span>Students</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.schoolsSection} id="schools">
          <div className={styles.sectionInner}>
            <SectionHeading>Six schools</SectionHeading>
            <div className={styles.schoolGrid}>
              {programme.schools.map((school) => (
                <SchoolCard key={school.slug} school={school} />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.programmeOverview}>
          <div className={styles.sectionInner}>
            <div className={styles.programmeOverviewCopy}>
              <h2>One school. One week. Five or six teams.</h2>
              <p>
                Each week follows the same creative rhythm: understand a live brief, develop an original response,
                make the idea tangible and share it with an audience. The result is a portfolio of work that belongs
                to the students who made it.
              </p>
            </div>
            <div aria-label="Programme stages" className={styles.programmeStages}>
              {stages.map(([number, label]) => (
                <article className={styles.programmeStage} key={number}>
                  <span>{number}</span>
                  <h3>{label}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ProgrammeFooter />
      </div>
    </main>
  );
}
