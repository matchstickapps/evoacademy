import Image from "next/image";
import { Reveal } from "./motion";
import styles from "./opportunity-section.module.css";

export default function OpportunitySection() {
  return (
    <section aria-labelledby="opportunity-heading" className={styles.section}>
      <div className={styles.inner}>
        <Reveal as="h2" className={styles.heading} id="opportunity-heading">
          A generation at risk of missing opportunity
        </Reveal>
        <div className={styles.content}>
          <div className={styles.copy}>
            <p>
              The world of work is changing faster than ever before. Artificial
              intelligence, automation, advanced engineering, digital transformation
              and emerging technologies are reshaping industries at unprecedented
              pace. Yet for many young people, exposure to these industries remains
              limited while career aspirations are often formed early.
            </p>
            <p>
              Research consistently shows that by secondary school age, young people
              begin developing assumptions about the types of jobs available to
              them, what industries feel accessible, and where they believe they
              may or may not belong.
            </p>
            <p>
              Without meaningful employer interaction, many students default to
              limited awareness of local opportunities or narrow perceptions of
              career pathways. School careers staff work hard to engage local
              employers, yet budget constraints have led to fewer schools employing
              dedicated professionals to facilitate work experience. Increasingly,
              this is an extra job for an overburdened teacher or head of Year 10.
            </p>
            <Reveal className={styles.callout}>
              <p className={styles.statement}>
                The future workforce cannot simply be recruited. It must be
                nurtured, developed, inspired and reached earlier.
              </p>
              <p className={styles.label}>
                The challenge for highly skilled sectors
              </p>
            </Reveal>
          </div>
          <Reveal as="figure" className={styles.photo} variant="fade">
            <Image
              alt="A student sketching ideas beside a computer during an Evo Academy workshop"
              fill
              sizes="(max-width: 900px) 87.5vw, (max-width: 1920px) 33vw, 634px"
              src="/figma-assets/raw-06.jpeg"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
