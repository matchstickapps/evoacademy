import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProgrammeFooter, ProgrammeHeader, SectionHeading } from "../../components";
import MediaSlider from "../../media-slider";
import { getAllTeamParams, getTeam } from "@/lib/work-experience";
import styles from "../../work-experience.module.css";
import { Reveal, Stagger } from "../../../motion";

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
            <Reveal delay={200} duration={900} variant="pop">
              <MediaSlider
                presentationUrl={team.presentationUrl}
                slides={team.slides}
                teamName={team.name}
              />
            </Reveal>
          </div>
        </section>

        <section className={styles.otherTeams}>
          <div className={styles.sectionInner}>
            <SectionHeading>More from {school.name}</SectionHeading>
            <Stagger className={styles.otherTeamsGrid} step={90}>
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
            </Stagger>
          </div>
        </section>

        <ProgrammeFooter />
      </div>
    </main>
  );
}
