import type { Metadata } from "next";
import AudiencePage from "../audience-page";

export const metadata: Metadata = {
  title: "For Schools | Evo Academy",
  description: "Connect classroom learning with creative, hands-on work experiences for young people.",
};

export default function ForSchools() {
  return <AudiencePage
    audience="For Schools"
    title="Bring learning to life."
    subtitle="Real challenges. New possibilities."
    description="Connect classroom learning with the world of work. Give young people space to explore ideas, collaborate and share what they can do."
    image="raw-07.jpeg"
    imageAlt="Students working together on a laptop during an Evo Academy workshop"
    sectionTitle="Learning through doing"
    steps={[
      { title: "Explore a challenge", description: "Start with a creative brief that gives students a reason to ask questions, try new tools and think differently." },
      { title: "Build together", description: "Work in teams and learn from industry mentors as ideas become projects students can share." },
      { title: "Find their voice", description: "Present their work, explain their thinking and reflect on the skills they have practised." },
    ]}
    invitation="Plan your next learning experience."
  />;
}
