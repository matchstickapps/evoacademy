import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import VideoShowcase from "./video-showcase";

const asset = (name: string) => `/figma-assets/${name}`;

type PolaroidProps = {
  alt: string;
  className: string;
  objectPosition?: string;
  src: string;
};

function Polaroid({ alt, className, objectPosition, src }: PolaroidProps) {
  return (
    <figure className={`${styles.polaroid} ${className}`}>
      <Image
        alt={alt}
        fill
        loading="eager"
        sizes="(max-width: 767px) 52vw, (max-width: 900px) 30vw, 22vw"
        src={src}
        style={{ objectPosition }}
      />
    </figure>
  );
}

function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`${styles.sectionTitle} ${className}`}>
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
    </div>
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
        <section aria-labelledby="hero-heading" className={styles.hero}>
          <div className={styles.heroInner}>
          <Image
            aria-hidden="true"
            alt=""
            className={styles.heroRibbon}
            height={690}
            loading="eager"
            src={asset("svg-06.svg")}
            unoptimized
            width={838}
          />
          <Image
            aria-hidden="true"
            alt=""
            className={styles.heroOrbit}
            height={1605}
            loading="eager"
            src={asset("svg-04.svg")}
            unoptimized
            width={725}
          />

          <header className={styles.header} id="partners">
            <a aria-label="Evo Academy — home" className={styles.evoLogo} href="#top">
              <Image alt="Evo Academy" fill loading="eager" sizes="5vw" src={asset("menu-logo-1.png")} />
            </a>
            <a
              aria-label="Futures For All"
              className={styles.ffaLogo}
              href="https://www.futuresforall.org/"
              rel="noreferrer"
              target="_blank"
            >
              <Image alt="Futures For All" fill loading="eager" sizes="13vw" src={asset("futures-for-all.svg")} unoptimized />
            </a>
            <a
              aria-label="Clarks"
              className={styles.clarksLogo}
              href="https://www.clarks.com/"
              rel="noreferrer"
              target="_blank"
            >
              <Image alt="Clarks" fill loading="eager" sizes="9vw" src={asset("clarks.svg")} unoptimized />
            </a>
          </header>

          <div className={styles.heroCopy}>
            <h1 id="hero-heading">
              <span>Create.</span>
              <span>Build.</span>
              <span>Launch.</span>
            </h1>
            <Image
              aria-hidden="true"
              alt=""
              className={styles.heroUnderline}
              height={35}
              src={asset("svg-07.svg")}
              unoptimized
              width={757}
            />
          </div>
          <p className={styles.heroSubtitle}>5 day work experience programme</p>

          <div aria-label="Programme highlights" className={styles.heroCollage}>
            <Polaroid
              alt="Two students working together on a laptop"
              className={styles.photoTeam}
              src={asset("raw-07.jpeg")}
            />
            <Polaroid
              alt="A mentor speaking with students"
              className={styles.photoSpeaker}
              objectPosition="center 37%"
              src={asset("raw-11.jpeg")}
            />
            <Polaroid
              alt="A student building a presentation on a laptop"
              className={styles.photoLaptop}
              objectPosition="center"
              src={asset("raw-16.jpeg")}
            />
            <Polaroid
              alt="A participant sketching a trainer design"
              className={styles.photoSketch}
              objectPosition="center 64%"
              src={asset("raw-20.jpeg")}
            />
          </div>

          <Image
            aria-hidden="true"
            alt=""
            className={styles.starsSticker}
            height={388}
            src={asset("sticker-stars.png")}
            width={425}
          />
          <Image
            aria-hidden="true"
            alt=""
            className={styles.chatbotSticker}
            height={388}
            src={asset("sticker-chatbot.png")}
            width={369}
          />

          <SectionTitle className={styles.whyTitle}>Why?</SectionTitle>
          </div>
        </section>

        <section aria-labelledby="showcase-heading" className={styles.showcaseIntro} id="showcase">
          <div className={styles.showcaseInner}>
            <div
              aria-label="Placeholder for 2026 work experience programme photography"
              className={styles.showcaseVisual}
              role="img"
            >
              <span className={styles.showcasePlaceholderLabel}>Image placeholder</span>
              <span aria-hidden="true" className={styles.showcaseYear}>
                2026
              </span>
              <span aria-hidden="true" className={styles.showcasePlaceholderFrame} />
            </div>

            <div className={styles.showcaseCopy}>
              <p className={styles.showcaseEyebrow}>Evo Academy · 2026</p>
              <h2 id="showcase-heading">The 2026 Work Experience Programme</h2>
              <p className={styles.showcaseDescription}>
                Five hands-on days for young people to work with industry mentors, shape an idea and turn it into
                something they can present, share and be proud of.
              </p>
              <Link className={styles.showcaseCta} href="/work-experience-2026">
                2026 Showcase
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <VideoShowcase />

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
          <Image
            aria-hidden="true"
            alt=""
            className={styles.tealSwoosh}
            height={927}
            src={asset("svg-15.svg")}
            unoptimized
            width={1146}
          />
          <Image
            aria-hidden="true"
            alt=""
            className={styles.computerSticker}
            height={378}
            src={asset("sticker-computer.png")}
            width={412}
          />

          <SectionTitle className={styles.programmeTitle}>
            <span id="programme-heading">Title</span>
          </SectionTitle>

          <p className={styles.galleryHint}>Swipe to explore</p>

          <div aria-label="Programme gallery" className={styles.gallery} id="gallery" role="region" tabIndex={0}>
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
          </div>

          <Image
            aria-hidden="true"
            alt=""
            className={styles.imageSticker}
            height={341}
            src={asset("raw-13.png")}
            width={348}
          />
          </div>
        </section>

        <footer className={styles.footer}>
          <div className={styles.footerContent}>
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
                { href: "#why", label: "Why?" },
                { href: "#programme", label: "Programme" },
                { href: "#gallery", label: "Gallery" },
              ]}
            />
            <FooterLinkColumn
              heading="Partners"
              links={[
                { href: "https://www.futuresforall.org/", label: "Futures For All" },
                { href: "https://www.clarks.com/", label: "Clarks" },
                { href: "#partners", label: "Evo Academy" },
                { href: "#why", label: "Watch the film" },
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
          </div>
        </footer>
      </div>
    </main>
  );
}
