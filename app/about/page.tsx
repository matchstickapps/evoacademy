import type { Metadata } from "next";
import AudiencePage from "../audience-page";

export const metadata: Metadata = {
  title: "About | Evo Academy",
  description: "Evo Academy connects education and industry through creative, hands-on experiences for young people.",
};

export default function About() {
  return <AudiencePage
    audience="About Evo Academy"
    title="Futures start with doing."
    subtitle="Connecting education and industry."
    description="Evo Academy brings young people and industry together through creative, hands-on experiences. A place to explore modern tools, work on real challenges and turn an idea into something to be proud of."
    image="raw-14.jpeg"
    imageAlt="An Evo Academy mentor presenting to students during a workshop"
    sectionTitle="Our approach"
    steps={[
      { title: "Make it real", description: "Connect learning to a practical challenge, with opportunities to build, test and present an idea." },
      { title: "Make it together", description: "Bring students and industry mentors into the same conversation, with teamwork at the heart of the experience." },
      { title: "Make it possible", description: "Create space for confidence, creativity and career awareness to grow through doing." },
    ]}
    invitation="Let’s create the next experience together."
  />;
}
