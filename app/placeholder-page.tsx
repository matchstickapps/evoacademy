import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { brandFonts } from "./brand-fonts";
import SiteHeader from "./site-header";
import topStyles from "./home-top.module.css";
import styles from "./audience-page.module.css";
import { Reveal } from "./motion";

type PlaceholderPageProps = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
};

export default function PlaceholderPage({ title, subtitle, description, image, imageAlt, children }: PlaceholderPageProps) {
  return (
    <div className={`${topStyles.surface} ${brandFonts}`} style={{ minHeight: "100svh" }}>
      <SiteHeader />
      <main>
        <section aria-labelledby="hero-heading" className={topStyles.hero}>
          <div className={topStyles.copy}>
            <p className={topStyles.eyebrow}>Coming soon</p>
            <h1 className={`${topStyles.heading} ${styles.heading}`} id="hero-heading">{title}</h1>
            <Image aria-hidden="true" alt="" className={topStyles.underline} height={33} src="/figma-assets/home-underline.svg" unoptimized width={708} />
            <p className={topStyles.subtitle}>{subtitle}</p>
            <p className={topStyles.description}>{description}</p>
            <div className={topStyles.actions}>
              <Link className={topStyles.button} href="/work-experience-2026">Explore the 2026 showcase</Link>
            </div>
          </div>
          <Reveal as="figure" className={styles.photo} delay={260} duration={1000} rotate="4deg" variant="right">
            <Image alt={imageAlt} fill loading="eager" sizes="(max-width: 767px) 88vw, 42vw" src={`/figma-assets/${image}`} />
          </Reveal>
        </section>
        {children}
      </main>
    </div>
  );
}
