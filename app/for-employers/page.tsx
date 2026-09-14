import type { Metadata } from "next";
import AudiencePage from "../audience-page";

export const metadata: Metadata = {
  title: "For Employers | Evo Academy",
  description: "Connect your industry with young people through creative challenges and hands-on learning.",
};

export default function ForEmployers() {
  return <AudiencePage
    audience="For Employers"
    title="Help shape what’s next."
    subtitle="Your experience. Their possibilities."
    description="Bring the world of work closer to young people. Share your perspective, introduce a real challenge and help students discover where their skills could take them."
    image="raw-11.jpeg"
    imageAlt="An industry mentor speaking with young people at an Evo Academy session"
    sectionTitle="Make a connection"
    steps={[
      { title: "Share a challenge", description: "Explore how a question from your industry could become a creative learning brief for students." },
      { title: "Share your experience", description: "Help young people understand the people, tools and thinking behind the work you do." },
      { title: "See fresh perspectives", description: "Listen to students’ ideas, offer feedback and celebrate what they have created together." },
    ]}
    invitation="Explore a partnership with Evo Academy."
  />;
}
