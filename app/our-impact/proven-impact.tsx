import Image from "next/image";
import styles from "./proven-impact.module.css";

export default function ProvenImpact() {
  return (
    <section aria-labelledby="proven-impact-heading" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Delivering impact in the real world</p>
        <h2 className={styles.heading} id="proven-impact-heading">
          Not a theoretical model, <span className={styles.circled}>a proven one</span>
        </h2>
        <p className={styles.intro}>
          Evo Academy has already been successfully delivered across multiple
          programmes, partners and environments.
        </p>

        <div className={styles.grid}>
          <article aria-labelledby="impact-clarks" className={styles.card}>
            <header className={styles.cardHeader}>
              <h3 className={styles.logo} id="impact-clarks">
                <Image alt="Clarks" className={styles.clarks} height={45} src="/figma-assets/clarks.svg" unoptimized width={168} />
              </h3>
              <p className={styles.badge}>Flagship programme</p>
            </header>
            <p>
              A high-performance, centralised work experience programme delivered
              over two years with schools across Somerset, engaging <strong>over
              300 Year 10 students</strong>. Students were challenged to reimagine
              a Clarks sub-brand: defining a target audience, designing a product
              concept, building a brand identity, creating marketing assets and
              presenting their ideas to industry professionals.
            </p>
            <div className={styles.outcome}>
              <h4>Outcomes</h4>
              <p>
                Exceptional creativity, rapid skill development, high-quality
                outputs, increased confidence and strong presentation capability.
                Industry partners reported being impressed by the quality of
                thinking, surprised by the speed of execution, and encouraged by
                the potential of young talent.
              </p>
            </div>
          </article>

          <article aria-labelledby="impact-cec" className={styles.card}>
            <header className={styles.cardHeader}>
              <h3 className={styles.logo} id="impact-cec">
                <Image alt="The Careers & Enterprise Company" className={styles.cec} height={1111} sizes="(max-width: 1280px) 160px, 240px" src="/impact-assets/careers-and-enterprise.png" width={2550} />
              </h3>
              <p className={styles.badge}>Regional pilot</p>
            </header>
            <p>
              Eight one-day workshops delivered to Year 10 students across Devon,
              heavily influenced by the successful Clarks brief and model
              providing a real-world innovation environment, proximity to
              aerospace and engineering context, and a high-quality delivery
              setting.
            </p>
            <div className={styles.outcome}>
              <h4>Outcomes</h4>
              <p>
                Strong engagement from local schools, high levels of student
                participation, excellent feedback from educators and clear
                alignment with STEM and future skills. Students responded
                particularly well to working in an innovation environment,
                engaging with real-world themes, and being treated like
                professionals.
              </p>
            </div>
          </article>

          <article aria-labelledby="impact-futures" className={styles.card}>
            <header className={styles.cardHeader}>
              <h3 className={styles.logo} id="impact-futures">
                <Image alt="Futures For All" className={styles.futures} height={55} src="/impact-assets/futures-for-all.svg" unoptimized width={239} />
              </h3>
              <p className={styles.badge}>Strategic partner</p>
            </header>
            <p>
              A strong working relationship with Futures for All, the UK&apos;s
              leading organisation with extensive school networks providing access
              to a large number of schools, established trust with educators,
              operational scalability and programme reach across multiple regions.
            </p>
            <div className={styles.outcome}>
              <h4>For Leonardo</h4>
              <p>
                The programme could scale more quickly, reach more students,
                engage priority schools and ensure consistent delivery quality.
              </p>
            </div>
          </article>

          <article aria-labelledby="impact-tech" className={styles.card}>
            <header className={styles.cardHeader}>
              <h3 className={styles.logo} id="impact-tech">
                <Image alt="Tech South West" className={styles.tech} height={75} src="/impact-assets/tech-south-west.png" width={90} />
              </h3>
              <p className={styles.badge}>Strategic partner</p>
            </header>
            <p>
              A partnership with the primary regional cluster organisation
              dedicated to supporting, connecting and showcasing the technology
              sector across the South West providing access to the largest group
              of enterprise, SME and startup businesses, links with key
              educational institutions, funding programmes and national exposure.
            </p>
            <div className={styles.outcome}>
              <h4>For Leonardo</h4>
              <p>
                Inspire more enterprise businesses in the talent space, build
                links across business and education, and showcase Leonardo
                regionally and nationally.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
