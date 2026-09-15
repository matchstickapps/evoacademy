import Image from "next/image";
import styles from "./work-experience-gap.module.css";

const skills = [
  "Confidence",
  "Communication",
  "Creativity",
  "Problem-solving",
  "Collaboration",
  "Technical curiosity",
  "Resilience",
  "Innovation capability",
];

export default function WorkExperienceGap() {
  return (
    <section aria-labelledby="work-experience-gap-heading" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>The work experience gap</p>
        <h2 className={styles.heading} id="work-experience-gap-heading">
          Traditional work experience is no longer enough
        </h2>

        <div className={styles.copy}>
          <div>
            <p>
              Across the UK, meaningful work experience opportunities have declined
              significantly over the last decade. While expectations around careers
              education have increased, access to meaningful employer-led experiences
              remains inconsistent.
            </p>
            <p>
              Many schools continue to struggle with employer access, meaningful
              placement opportunities, safeguarding and insurance complexity, limited
              industry participation, and time and resource constraints. As a result,
              too many young people miss access to the experiences that shape
              confidence, aspiration and future career awareness.
            </p>
          </div>
          <div>
            <p>
              In short, traditional work experience models rarely reflect the needs
              of either employers or students. <strong>Historically, work experience
              consisted of passive observation rather than active participation.</strong>{" "}
              Young people watched, shadowed, listened but rarely contributed. The
              result was experiences that often failed to inspire or meaningfully
              shift ambition.
            </p>
            <p>
              Tomorrow’s careers require a different approach. Most importantly,
              young people need opportunities to connect what they learn in
              education with the real world.
            </p>
          </div>
        </div>

        <div className={styles.experience}>
          <div className={styles.outcomes}>
            <h3 className={styles.label}>What immersive experience must build</h3>
            <ul aria-label="Skills built through immersive experience" className={styles.skills}>
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
            <figure className={styles.quote}>
              <blockquote>
                Young people watched, shadowed, listened but rarely contributed.
              </blockquote>
              <figcaption>The old model of work experience</figcaption>
            </figure>
          </div>
          <figure className={styles.photo}>
            <Image
              alt="A student sketching a shoe design during an Evo Academy workshop"
              fill
              sizes="(max-width: 800px) 87.5vw, (max-width: 1920px) 42vw, 806px"
              src="/figma-assets/raw-20.jpeg"
            />
          </figure>
        </div>
      </div>
      <svg aria-hidden="true" className={styles.curve} viewBox="0 0 1440 640" fill="none">
        <path d="M-180 780 0 400M265 810C200 165 760 15 840 610S1210 965 1570 360" stroke="currentColor" strokeLinecap="round" strokeWidth="160" />
      </svg>
    </section>
  );
}
