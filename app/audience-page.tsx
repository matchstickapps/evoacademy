import Image from "next/image";
import Link from "next/link";
import { brandFonts } from "./brand-fonts";
import SiteHeader from "./site-header";
import { contactUrl } from "./site-links";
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
          <figure className={styles.photo}>
            <Image alt={props.imageAlt} fill loading="eager" sizes="(max-width: 767px) 88vw, 42vw" src={`/figma-assets/${props.image}`} />
          </figure>
        </section>
        <section aria-labelledby="approach-heading" className={styles.approach}>
          <div className={styles.inner}>
            <h2 id="approach-heading">{props.sectionTitle}</h2>
            <div className={styles.steps}>
              {props.steps.map((step, index) => (
                <article className={styles.step} key={step.title}>
                  <span aria-hidden="true" className={styles.number}>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="invitation-heading" className={styles.invitation}>
          <div>
            <p className={topStyles.eyebrow}>Let’s build brighter futures</p>
            <h2 id="invitation-heading">{props.invitation}</h2>
          </div>
          <a className={topStyles.button} href={contactUrl}>Get in touch</a>
        </section>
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
