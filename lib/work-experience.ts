import programmeData from "@/data/work-experience-2026.json";

export type ImageSlide = {
  type: "image";
  src: string;
  alt: string;
};

export type VideoSlide = {
  type: "video";
  src: string;
  title: string;
};

export type MediaSlide = ImageSlide | VideoSlide;

export type Team = {
  slug: string;
  name: string;
  description: string;
  callout: string;
  presentationUrl?: string;
  slides: MediaSlide[];
};

export type School = {
  slug: string;
  name: string;
  shortName: string;
  week: number;
  location: string;
  studentCount: number;
  summary: string;
  heroImage: string;
  socialImages: string[];
  teams: Team[];
};

export type WorkExperienceProgramme = {
  year: number;
  name: string;
  description: string;
  duration: string;
  schoolCount: number;
  studentCount: number;
  schools: School[];
};

export const workExperienceProgramme = programmeData as WorkExperienceProgramme;

export function getSchool(schoolSlug: string) {
  return workExperienceProgramme.schools.find((school) => school.slug === schoolSlug);
}

export function getTeam(schoolSlug: string, teamSlug: string) {
  const school = getSchool(schoolSlug);
  const team = school?.teams.find((candidate) => candidate.slug === teamSlug);

  return school && team ? { school, team } : undefined;
}

export function getAllTeamParams() {
  return workExperienceProgramme.schools.flatMap((school) =>
    school.teams.map((team) => ({ schoolSlug: school.slug, teamSlug: team.slug })),
  );
}
