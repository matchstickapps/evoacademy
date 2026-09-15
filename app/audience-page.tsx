import Image from "next/image";
import Link from "next/link";
import { brandFonts } from "./brand-fonts";
import SiteHeader from "./site-header";
import WhyEvoSection from "./why-evo-section";
import { contactUrl } from "./site-links";
import { Reveal, Stagger } from "./motion";
import topStyles from "./home-top.module.css";
import styles from "./audience-page.module.css";

type AudiencePageProps = {
  audience: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  sectionTitle: string;
  steps: Array<{ title: string; description: string }>;
  invitation: string;
};

export default function AudiencePage(props: AudiencePageProps) {
  return (
    <div className={`${topStyles.surface} ${brandFonts}`}>
      <SiteHeader />
      <main>
        <section aria-labelledby="audience-heading" className={topStyles.hero}>
          <div className={topStyles.copy}>
            <p className={topStyles.eyebrow}>{props.audience}</p>
            <h1 className={`${topStyles.heading} ${styles.heading}`} id="audience-heading">{props.title}</h1>
            <Image aria-hidden="true" alt="" className={topStyles.underline} height={33} src="/figma-assets/home-underline.svg" unoptimized width={708} />
            <p className={topStyles.subtitle}>{props.subtitle}</p>
            <p className={topStyles.description}>{props.description}</p>
            <div className={topStyles.actions}>
              <a className={topStyles.button} href={contactUrl}>Get in touch</a>
              <Link className={`${topStyles.button} ${topStyles.secondary}`} href="/work-experience-2026">2026 Showcase</Link>
            </div>
          </div>
          <Reveal as="figure" className={styles.photo} delay={260} duration={1000} rotate="4deg" variant="right">
            <Image alt={props.imageAlt} fill loading="eager" sizes="(max-width: 767px) 88vw, 42vw" src={`/figma-assets/${props.image}`} />
          </Reveal>
        </section>
        <WhyEvoSection />
        <section aria-labelledby="approach-heading" className={styles.approach}>
          <div className={styles.inner}>
            <Reveal as="h2" duration={900} id="approach-heading" variant="draw">{props.sectionTitle}</Reveal>
            <Stagger className={styles.steps} step={130}>
              {props.steps.map((step, index) => (
                <article className={styles.step} key={step.title}>
                  <span aria-hidden="true" className={styles.number}>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </Stagger>
          </div>
        </section>
        <Stagger as="section" aria-labelledby="invitation-heading" className={styles.invitation} step={140}>
          <div>
            <p className={topStyles.eyebrow}>Let’s build brighter futures</p>
            <h2 id="invitation-heading">{props.invitation}</h2>
          </div>
          <a className={topStyles.button} href={contactUrl}>Get in touch</a>
        </Stagger>
      </main>
      <footer className={styles.footer}>
        <Link href="/">Evo Academy</Link>
        <nav aria-label="Footer navigation">
          <Link href="/for-schools">For Schools</Link>
          <Link href="/for-employers">For Employers</Link>
          <Link href="/about">About</Link>
          <a href={contactUrl}>Contact</a>
        </nav>
      </footer>
    </div>
  );
}
