import type { Metadata } from "next";
import PlaceholderPage from "../placeholder-page";
import ProvenImpact from "./proven-impact";

export const metadata: Metadata = {
  title: "Our Impact | Evo Academy",
  description: "Discover the stories behind Evo Academy’s work with young people. More about our impact coming soon.",
};

export default function OurImpact() {
  return <PlaceholderPage
    title="Our impact"
    subtitle="Small beginnings. Brighter futures."
    description="The people, projects and possibilities behind our work. We’ll be sharing more stories from our programmes here soon."
    image="raw-16.jpeg"
    imageAlt="A student creating a digital presentation during an Evo Academy workshop"
  >
    <ProvenImpact />
  </PlaceholderPage>;
}
