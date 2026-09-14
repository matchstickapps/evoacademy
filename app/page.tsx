import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";
import SiteHeader from "./site-header";
import { brandFonts } from "./brand-fonts";
import topStyles from "./home-top.module.css";
import { ParallaxLayer, Reveal, Stagger, Ticker } from "./motion";

export const metadata: Metadata = {
  title: "This Is Where Futures Are Made | Evo Academy",
  description: "Connecting education and industry through creative, hands-on experiences for young people.",
};

const asset = (name: string) => `/figma-assets/${name}`;

type PolaroidProps = {
  alt: string;
  className: string;
  objectPosition?: string;
  src: string;
};

function Polaroid({ alt, className, objectPosition, src }: PolaroidProps) {
  return (
    <figure className={`${topStyles.polaroid} ${className}`}>
      <Image
        alt={alt}
        fill
        loading="eager"
        sizes="(max-width: 767px) 45vw, 20vw"
        src={src}
        style={{ objectPosition }}
      />
    </figure>
  );
}

function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <Stagger className={`${styles.sectionTitle} ${className}`} step={140}>
      <h2>{children}</h2>
      <Image
        aria-hidden="true"
        alt=""
        className={styles.sectionUnderline}
        height={35}
        src={asset("svg-14.svg")}
        unoptimized
        width={385}
      />
    </Stagger>
  );
}

const galleryItems = [
  { src: "raw-14.jpeg", alt: "A mentor presenting to students" },
  { src: "raw-06.jpeg", alt: "A student collaborating during the workshop" },
  { src: "raw-16.jpeg", alt: "A student creating a digital presentation" },
  { src: "raw-07.jpeg", alt: "Two students working together at a laptop" },
  { src: "raw-17.jpeg", alt: "A student listening during a group session" },
  { src: "raw-15.jpeg", alt: "Students reviewing a project together" },
  { src: "raw-20.jpeg", alt: "A participant sketching a trainer design" },
];

function GalleryCard({ alt, className = "", src }: { alt: string; className?: string; src: string }) {
  return (
    <figure className={`${styles.galleryCard} ${className}`}>
      <Image alt={alt} fill loading="eager" sizes="(max-width: 767px) 78vw, 25vw" src={asset(src)} />
    </figure>
  );
}

function FooterLinkColumn({ heading, links }: { heading: string; links: Array<{ href: string; label: string }> }) {
  return (
    <nav aria-label={heading} className={styles.footerColumn}>
      <h3>{heading}</h3>
      {links.map((link) => (
        <a href={link.href} key={link.label}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export default function Home() {
  return (
    <main className={styles.page} id="top">
      <div className={styles.canvas}>
        <div className={`${topStyles.surface} ${brandFonts}`}>
          <SiteHeader />
          <section aria-labelledby="hero-heading" className={topStyles.hero}>
            <div className={topStyles.copy}>
              <p className={topStyles.eyebrow}>Home</p>
              <h1 className={topStyles.heading} id="hero-heading">
                <span>THIS IS WHERE</span>
                <span>FUTURES ARE</span>
                <span>MADE.</span>
              </h1>
              <Image aria-hidden="true" alt="" className={topStyles.underline} height={33} src={asset("home-underline.svg")} unoptimized width={708} />
              <p className={topStyles.subtitle}>Real challenges. Real skills. Real possibility.</p>
              <p className={topStyles.description}>
                Connecting education and industry through creative, hands-on experiences for young people.
              </p>
              <div className={topStyles.actions}>
                <Link className={topStyles.button} href="/for-schools">For Schools</Link>
                <Link className={`${topStyles.button} ${topStyles.secondary}`} href="/for-employers">For Employers</Link>
              </div>
            </div>
            <ParallaxLayer aria-label="Programme highlights" className={topStyles.collage}>
              <Polaroid alt="Two students working together on a laptop" className={topStyles.photoTeam} src={asset("raw-07.jpeg")} />
              <Polaroid alt="A mentor speaking with students" className={topStyles.photoSpeaker} objectPosition="center 37%" src={asset("raw-11.jpeg")} />
              <Polaroid alt="A participant sketching a trainer design" className={topStyles.photoSketch} objectPosition="center 64%" src={asset("raw-20.jpeg")} />
              <Polaroid alt="A student building a presentation on a laptop" className={topStyles.photoLaptop} src={asset("raw-16.jpeg")} />
              <Image aria-hidden="true" alt="" className={topStyles.stars} height={388} src={asset("sticker-stars.png")} width={425} />
            </ParallaxLayer>
          </section>
        </div>

        <Ticker items={["Discover", "Create", "Build", "Showcase"]} />

        <section aria-labelledby="showcase-heading" className={styles.showcaseIntro} id="showcase">
          <div className={styles.showcaseInner}>
            <Reveal className={styles.showcaseVisual} rotate="-1.4deg" variant="left">
              <Image
                alt="Evo Academy work experience participants and mentors celebrating with their certificates"
                className={styles.showcasePhoto}
                height={853}
                sizes="(max-width: 767px) 90vw, 44vw"
                src="/wex-group.jpeg"
                width={1280}
              />
            </Reveal>

            <Stagger className={styles.showcaseCopy} step={110}>
              <p className={styles.showcaseEyebrow}>Evo Academy · 2026</p>
              <h2 id="showcase-heading">The 2026 Work Experience Programme</h2>
              <p className={styles.showcaseDescription}>
                Five hands-on days for young people to work with industry mentors, shape an idea and turn it into
                something they can present, share and be proud of.
              </p>
              <Link className={styles.showcaseCta} href="/work-experience-2026" >
                2026 Showcase
                <span aria-hidden="true">↗</span>
              </Link>
            </Stagger>
          </div>
        </section>

        <section aria-labelledby="programme-heading" className={styles.programme} id="programme">
          <Image
            aria-hidden="true"
            alt=""
            className={styles.programmeBackground}
            fill
            sizes="100vw"
            src={asset("svg-09.svg")}
            unoptimized
          />
          <div className={styles.programmeInner}>
          <Reveal aria-hidden="true" className={styles.tealSwoosh} duration={1200} rotate="-97.51deg" variant="fade">
            <Image alt="" height={927} src={asset("svg-15.svg")} unoptimized width={1146} />
          </Reveal>
          <Reveal aria-hidden="true" className={styles.computerSticker} delay={120} rotate="-10.94deg" variant="pop">
            <Image alt="" height={378} src={asset("sticker-computer.png")} width={412} />
          </Reveal>

          <SectionTitle className={styles.programmeTitle}>
            <span id="programme-heading">In Action</span>
          </SectionTitle>

          <p className={styles.galleryHint}>Swipe to explore</p>

          <Stagger aria-label="Programme gallery" className={styles.gallery} id="gallery" role="region" step={110} tabIndex={0}>
            <GalleryCard {...galleryItems[0]} className={styles.galleryTall} />
            <div className={styles.galleryColumn}>
              <GalleryCard {...galleryItems[1]} />
              <GalleryCard {...galleryItems[2]} />
            </div>
            <GalleryCard {...galleryItems[3]} className={styles.galleryTall} />
            <div className={styles.galleryColumn}>
              <GalleryCard {...galleryItems[4]} />
              <GalleryCard {...galleryItems[5]} />
            </div>
            <GalleryCard {...galleryItems[6]} className={styles.galleryTall} />
          </Stagger>

          <Reveal aria-hidden="true" className={styles.imageSticker} rotate="10.61deg" variant="pop">
            <Image alt="" height={341} src={asset("raw-13.png")} width={348} />
          </Reveal>
          </div>
        </section>

        <footer className={styles.footer}>
          <Stagger className={styles.footerContent} step={110}>
            <nav aria-label="Social media" className={styles.socialLinks}>
              <a aria-label="X" href="https://x.com/" rel="noreferrer" target="_blank">
                <Image alt="" height={24} src={asset("svg-01.svg")} unoptimized width={24} />
              </a>
              <a aria-label="Instagram" href="https://www.instagram.com/" rel="noreferrer" target="_blank">
                <Image alt="" height={24} src={asset("svg-18.svg")} unoptimized width={24} />
              </a>
              <a aria-label="YouTube" href="https://www.youtube.com/" rel="noreferrer" target="_blank">
                <Image alt="" height={24} src={asset("svg-03.svg")} unoptimized width={24} />
              </a>
              <a aria-label="LinkedIn" href="https://www.linkedin.com/" rel="noreferrer" target="_blank">
                <Image alt="" height={24} src={asset("svg-02.svg")} unoptimized width={24} />
              </a>
            </nav>

            <FooterLinkColumn
              heading="Explore"
              links={[
                { href: "#top", label: "Home" },
                { href: "/about", label: "About" },
                { href: "#programme", label: "Programme" },
                { href: "#gallery", label: "Gallery" },
              ]}
            />
            <FooterLinkColumn
              heading="Partners"
              links={[
                { href: "https://www.futuresforall.org/", label: "Futures For All" },
                { href: "https://www.clarks.com/", label: "Clarks" },
                { href: "/about", label: "Evo Academy" },
                { href: "/work-experience-2026", label: "2026 Showcase" },
              ]}
            />
            <FooterLinkColumn
              heading="Connect"
              links={[
                { href: "https://www.linkedin.com/company/trainedbyevo", label: "Get in touch" },
                { href: "https://www.instagram.com/", label: "Instagram" },
                { href: "https://www.linkedin.com/", label: "LinkedIn" },
                { href: "https://www.youtube.com/", label: "YouTube" },
              ]}
            />
          </Stagger>
        </footer>
      </div>
    </main>
  );
}
