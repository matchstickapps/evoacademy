import type { Metadata } from "next";
import PlaceholderPage from "../placeholder-page";
import WorkExperienceGap from "./work-experience-gap";
import OpportunityChallenges from "./opportunity-challenges";

export const metadata: Metadata = {
  title: "Our Programmes | Evo Academy",
  description: "Creative, hands-on experiences connecting young people with the world of work. More about our programmes coming soon.",
};

export default function OurProgrammes() {
  return <PlaceholderPage
    title="Our programmes"
    subtitle="Real challenges. New possibilities."
    description="Creative, hands-on experiences that connect young people with the world of work. More about our programmes is on its way."
    image="raw-07.jpeg"
    imageAlt="Students working together at a laptop during an Evo Academy workshop"
  >
    <WorkExperienceGap />
    <OpportunityChallenges />
  </PlaceholderPage>;
}
