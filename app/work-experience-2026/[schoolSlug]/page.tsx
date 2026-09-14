import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProgrammeFooter, ProgrammeHeader, SectionHeading, TeamCard } from "../components";
import { getSchool, workExperienceProgramme } from "@/lib/work-experience";
import styles from "../work-experience.module.css";
import { Reveal, Stagger } from "../../motion";

type SchoolPageProps = {
  params: Promise<{ schoolSlug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return workExperienceProgramme.schools.map((school) => ({ schoolSlug: school.slug }));
}

export async function generateMetadata({ params }: SchoolPageProps): Promise<Metadata> {
  const { schoolSlug } = await params;
  const school = getSchool(schoolSlug);

  return school
    ? {
        title: `${school.name} | Work Experience 2026`,
        description: `Meet the ${school.teams.length} teams from the ${school.name} work experience week at Evo Academy.`,
      }
    : {};
}

export default async function SchoolPage({ params }: SchoolPageProps) {
  const { schoolSlug } = await params;
  const school = getSchool(schoolSlug);

  if (!school) notFound();

  const awards = [
    { label: "Boldest story", team: school.teams[0].name },
    { label: "Best teamwork", team: school.teams[2].name },
    { label: "Audience choice", team: school.teams[4].name },
  ];

  return (
    <main className={styles.page}>
      <div className={styles.pageLayer}>
        <ProgrammeHeader />

        <section className={styles.schoolHero}>
          <div className={styles.schoolHeroInner}>
            <div className={styles.schoolHeroCopy}>
              <p className={styles.schoolWeek}>
                Week {school.week} · {school.location}
              </p>
              <h1>{school.name}</h1>
              <Image
                alt=""
                className={styles.schoolTitleUnderline}
                height={35}
                src="/figma-assets/svg-14.svg"
                unoptimized
                width={650}
              />
              <p className={styles.schoolCount}>{school.studentCount} students</p>
            </div>

            <Reveal className={styles.schoolHeroImage} delay={220} duration={1000} rotate="-4deg" variant="right">
              <Image alt={`${school.name} students during work experience`} fill priority sizes="55vw" src={school.heroImage} />
            </Reveal>
            <Reveal aria-hidden="true" className={styles.schoolHeroSticker} delay={520} rotate="13deg" variant="pop">
              <Image alt="" height={388} src="/figma-assets/sticker-stars.png" width={425} />
            </Reveal>
          </div>
        </section>

        <section className={styles.schoolIntroduction}>
          <div className={styles.sectionInner}>
            <Reveal className={styles.schoolIntroImage} duration={950} variant="left">
              <Image alt={`${school.name} team workshop`} fill sizes="(max-width: 767px) 90vw, 48vw" src="/figma-assets/raw-15.jpeg" />
            </Reveal>
            <Stagger className={styles.schoolIntroCopy} step={120}>
              <strong>Inside week {school.week}</strong>
              <p>{school.summary}</p>
              <p>
                Across five focused days, {school.teams.length} teams moved from first observations to a finished
                story, prototype and presentation.
              </p>
            </Stagger>
          </div>
        </section>

        <section className={styles.teamsSection}>
          <div className={styles.sectionInner}>
            <SectionHeading>Teams</SectionHeading>
            <Stagger className={styles.teamGrid} step={90}>
              {school.teams.map((team, index) => (
                <TeamCard key={team.slug} schoolSlug={school.slug} team={team} teamNumber={index + 1} />
              ))}
            </Stagger>
          </div>
        </section>

        <section className={styles.awardsSection}>
          <div className={styles.sectionInner}>
            <SectionHeading>Awards</SectionHeading>
            <Stagger className={styles.awardsGrid} step={140}>
              {awards.map((award, index) => (
                <article className={styles.awardCard} key={award.label}>
                  <div className={styles.awardMedal}>{String(index + 1).padStart(2, "0")}</div>
                  <div>
                    <h3>{award.label}</h3>
                    <p>{award.team}</p>
                  </div>
                </article>
              ))}
            </Stagger>
          </div>
        </section>

        {school.socialImages.length > 0 && (
          <section className={styles.socialSection}>
            <SectionHeading>Social content</SectionHeading>
            <Stagger className={styles.socialGallery} step={80}>
              {school.socialImages.map((image, index) => (
                <div className={styles.socialImage} key={`${image}-${index}`}>
                  <Image
                    alt={`${school.name} social content ${index + 1}`}
                    fill
                    sizes="(max-width: 767px) 74vw, 340px"
                    src={image}
                  />
                </div>
              ))}
            </Stagger>
          </section>
        )}

        <ProgrammeFooter />
      </div>
    </main>
  );
}
