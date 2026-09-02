import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProgrammeFooter, ProgrammeHeader, SectionHeading, TeamCard } from "../components";
import { getSchool, workExperienceProgramme } from "@/lib/work-experience";
import styles from "../work-experience.module.css";

type SchoolPageProps = {
  params: Promise<{ schoolSlug: string }>;
};

const socialImages = ["raw-14.jpeg", "raw-06.jpeg", "raw-07.jpeg", "raw-17.jpeg", "raw-20.jpeg"];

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

            <div className={styles.schoolHeroImage}>
              <Image alt={`${school.name} students during work experience`} fill priority sizes="55vw" src={school.heroImage} />
            </div>
            <Image
              alt=""
              className={styles.schoolHeroSticker}
              height={388}
              src="/figma-assets/sticker-stars.png"
              width={425}
            />
          </div>
        </section>

        <section className={styles.schoolIntroduction}>
          <div className={styles.sectionInner}>
            <div className={styles.schoolIntroImage}>
              <Image alt={`${school.name} team workshop`} fill sizes="(max-width: 767px) 90vw, 48vw" src="/figma-assets/raw-15.jpeg" />
            </div>
            <div className={styles.schoolIntroCopy}>
              <strong>Inside week {school.week}</strong>
              <p>{school.summary}</p>
              <p>
                Across five focused days, {school.teams.length} teams moved from first observations to a finished
                story, prototype and presentation.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.teamsSection}>
          <div className={styles.sectionInner}>
            <SectionHeading>Teams</SectionHeading>
            <div className={styles.teamGrid}>
              {school.teams.map((team, index) => (
                <TeamCard key={team.slug} schoolSlug={school.slug} team={team} teamNumber={index + 1} />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.awardsSection}>
          <div className={styles.sectionInner}>
            <SectionHeading>Awards</SectionHeading>
            <div className={styles.awardsGrid}>
              {awards.map((award, index) => (
                <article className={styles.awardCard} key={award.label}>
                  <div className={styles.awardMedal}>{String(index + 1).padStart(2, "0")}</div>
                  <div>
                    <h3>{award.label}</h3>
                    <p>{award.team}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.socialSection}>
          <SectionHeading>Social content</SectionHeading>
          <div className={styles.socialGallery}>
            {socialImages.map((image, index) => (
              <div className={styles.socialImage} key={image}>
                <Image
                  alt={`${school.name} social content ${index + 1}`}
                  fill
                  sizes="(max-width: 767px) 74vw, 20vw"
                  src={`/figma-assets/${image}`}
                />
              </div>
            ))}
          </div>
        </section>

        <ProgrammeFooter />
      </div>
    </main>
  );
}
