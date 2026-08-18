import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProgrammeFooter, ProgrammeHeader, SectionHeading } from "../../components";
import MediaSlider from "../../media-slider";
import { getAllTeamParams, getTeam } from "@/lib/work-experience";
import styles from "../../work-experience.module.css";

type TeamPageProps = {
  params: Promise<{ schoolSlug: string; teamSlug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTeamParams();
}

export async function generateMetadata({ params }: TeamPageProps): Promise<Metadata> {
  const { schoolSlug, teamSlug } = await params;
  const result = getTeam(schoolSlug, teamSlug);

  return result
    ? {
        title: `${result.team.name} · ${result.school.name} | Work Experience 2026`,
        description: result.team.description,
      }
    : {};
}

export default async function TeamPage({ params }: TeamPageProps) {
  const { schoolSlug, teamSlug } = await params;
  const result = getTeam(schoolSlug, teamSlug);

  if (!result) notFound();

  const { school, team } = result;
  const otherTeams = school.teams.filter((candidate) => candidate.slug !== team.slug);

  return (
    <main className={styles.page}>
      <div className={styles.pageLayer}>
        <ProgrammeHeader />

        <section className={styles.teamHero}>
          <div className={styles.teamHeroInner}>
            <div className={styles.teamHeroTitle}>
              <p className={styles.teamBreadcrumb}>
                <Link href={`/work-experience-2026/${school.slug}`}>{school.name}</Link> · Week {school.week}
              </p>
              <h1>{team.name}</h1>
              <Image
                alt=""
                className={styles.teamTitleUnderline}
                height={35}
                src="/figma-assets/svg-14.svg"
                unoptimized
                width={620}
              />
            </div>
            <MediaSlider slides={team.slides} teamName={team.name} />
          </div>
        </section>

        <section className={styles.storySection}>
          <div className={styles.sectionInner}>
            <div>
              <p className={styles.storyEyebrow}>The idea</p>
              <h2>{team.name}</h2>
              <p className={styles.storyDescription}>{team.description}</p>
            </div>
            <blockquote className={styles.teamCallout}>“{team.callout}”</blockquote>
          </div>
        </section>

        <section className={styles.otherTeams}>
          <div className={styles.sectionInner}>
            <SectionHeading>More from {school.name}</SectionHeading>
            <div className={styles.otherTeamsGrid}>
              {otherTeams.map((candidate, index) => (
                <Link
                  className={styles.otherTeamLink}
                  href={`/work-experience-2026/${school.slug}/${candidate.slug}`}
                  key={candidate.slug}
                >
                  <span>Team {String(index + 1).padStart(2, "0")}</span>
                  <strong>{candidate.name}</strong>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ProgrammeFooter />
      </div>
    </main>
  );
}
