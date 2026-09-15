import Image from "next/image";
import styles from "./why-evo-section.module.css";

const principles = [
  {
    title: "Real-World Relevance",
    description: "Students work on genuine industry-inspired challenges.",
  },
  {
    title: "High-Performance Environment",
    description: "Students are treated like creators and innovators, not observers.",
  },
  {
    title: "Future-Focused Delivery",
    description: "AI, digital tools and modern workflows are embedded throughout.",
  },
];

const outcomes = [
  "High student engagement",
  "Strong attendance",
  "Exceptional creativity",
  "Measurable confidence growth",
  "Meaningful employer interaction",
  "Real-world outputs",
];

export default function WhyEvoSection() {
  return (
    <section aria-labelledby="why-evo-heading" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Why Evo Academy</p>
          <h2 className={styles.heading} id="why-evo-heading">
            Bridging the gap between education and industry
          </h2>
          <p>
            The traditional relationship between education and industry is no
            longer fit for purpose. For many young people, education and employment
            exist as two disconnected worlds. Schools focus on curriculum and
            employers focus on capability which means young people are left trying
            to bridge the gap themselves.
          </p>
          <p>
            <strong>Evo Academy exists to solve this problem.</strong> At its core,
            Evo Academy is designed to connect young people with real employers,
            build confidence and aspiration, develop future-ready skills, create
            meaningful experiences that feel relevant, and translate education
            into real-world application.
          </p>
          <p>
            Rather than passive observation, Evo Academy programmes are built
            around active participation, collaboration and challenge-based learning.
            Students do not sit and listen. They work in teams, solve real-world
            problems, use modern tools including AI, develop ideas from concept to
            execution, and present to industry professionals.
          </p>
          <div className={styles.shift}>
            <p>“I don&apos;t know<br />what I could do…”</p>
            <svg aria-hidden="true" className={styles.arrow} viewBox="0 0 170 24" fill="none">
              <path d="M1 12h165m-9-9 10 9-10 9" stroke="currentColor" strokeWidth="2.5" />
            </svg>
            <p><strong>“I can see myself<br /><span>doing this.</span>”</strong></p>
          </div>
          <p>
            This shift from passive to active learning is critical. It is what
            transforms a young person&apos;s mindset and it is the foundation of
            everything Evo Academy delivers.
          </p>
          <div className={styles.principles}>
            <h3 className={styles.label}>A proven model · Three core principles</h3>
            <ol className={styles.principleGrid}>
              {principles.map((principle, index) => (
                <li className={styles.principle} key={principle.title}>
                  <span aria-hidden="true" className={styles.number}>{index + 1}</span>
                  <h4>{principle.title}</h4>
                  <p>{principle.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className={styles.sidebar}>
          <figure className={styles.photo}>
            <Image
              alt="Students collaborating on a laptop during an Evo Academy workshop"
              fill
              sizes="(max-width: 600px) 87.5vw, (max-width: 900px) 42vw, (max-width: 1920px) 28vw, 538px"
              src="/figma-assets/raw-15.jpeg"
            />
          </figure>
          <aside aria-labelledby="why-evo-outcomes" className={styles.outcomes}>
            <h3 className={styles.label} id="why-evo-outcomes">The model<br />consistently delivers</h3>
            <ul>
              {outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
            </ul>
          </aside>
        </div>
      </div>
      <svg aria-hidden="true" className={styles.squiggle} viewBox="0 0 1440 400" fill="none" preserveAspectRatio="none">
        <path d="M-100 270C150 220-40 460 210 430S420 210 475 405 670 505 731 296 1040 119 1030 303 1190 478 1242 256 1350 76 1500 55" stroke="currentColor" strokeWidth="96" />
      </svg>
    </section>
  );
}
