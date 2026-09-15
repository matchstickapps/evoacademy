import Image from "next/image";
import styles from "./opportunity-challenges.module.css";

const priorities = [
  "Meaningful encounters with employers",
  "Experiences of workplaces",
  "Understanding labour market opportunity",
  "Career pathways and progression",
];

export default function OpportunityChallenges() {
  return (
    <section aria-label="Social mobility and Gatsby Benchmark challenges" className={styles.section}>
      <svg aria-hidden="true" className={styles.loop} viewBox="0 0 600 720" fill="none">
        <path d="M30-180C-110 650 510 870 380-120" stroke="currentColor" strokeWidth="145" />
      </svg>

      <div className={styles.inner}>
        <article aria-labelledby="social-mobility-heading" className={styles.mobility}>
          <p className={styles.eyebrow}>The social mobility challenge</p>
          <h2 className={styles.heading} id="social-mobility-heading">
            Talent exists everywhere. Opportunity does not
          </h2>
          <div className={styles.copy}>
            <p>
              Across many communities, access to career opportunities is unequal.
              Young people from disadvantaged or underrepresented backgrounds often
              face reduced employer exposure, limited professional networks, lower
              career confidence, lower awareness of pathways and fewer opportunities
              to engage with industry.
            </p>
            <p>
              Talent is evenly distributed but opportunity is not. For Leonardo,
              this creates a powerful opportunity to widen access to future careers,
              and to ensure young people from all backgrounds can fully understand:
            </p>
          </div>

          <blockquote className={styles.quote}>
            <p>“There is a place for someone <span>like me</span> here.”</p>
            <svg aria-hidden="true" className={styles.scribble} viewBox="0 0 600 230" fill="none" preserveAspectRatio="none">
              <path d="M558 102C526 15 211-20 78 52C-54 124 74 236 344 208C609 182 642 78 354 39C127 8 15 109 91 178M553 93C467 26 232 25 128 74C13 128 102 223 352 213C575 204 621 135 553 93Z" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
            </svg>
          </blockquote>

          <div className={styles.copy}>
            <p>
              This matters not only socially but commercially. The strongest future
              workforce is diverse, ambitious, locally connected, highly engaged
              and future-ready. Every young person who fails to see a pathway into
              education, training or employment represents not only a social
              challenge but a missed opportunity for Somerset’s future employers.
              The challenge is ensuring they can see a future for themselves within
              these industries before those opportunities pass them by.
            </p>
          </div>

          <div aria-hidden="true" className={styles.sticker}>
            <Image alt="" height={378} sizes="(max-width: 800px) 58vw, (max-width: 1920px) 30vw, 540px" src="/figma-assets/sticker-computer.png" width={412} />
          </div>
        </article>

        <article aria-labelledby="gatsby-challenge-heading" className={styles.gatsby}>
          <p className={`${styles.eyebrow} ${styles.gatsbyEyebrow}`}>The Gatsby Benchmark challenge</p>
          <h2 className={styles.heading} id="gatsby-challenge-heading">
            A growing expectation on employers
          </h2>
          <div className={styles.copy}>
            <p>
              The Gatsby Benchmarks have become the national framework for good
              careers guidance in schools. They place increasing emphasis on
              meaningful encounters with employers, experiences of workplaces, and
              understanding labour market opportunity, and career pathways and
              progression.
            </p>
            <p>
              Schools are under increasing pressure to provide young people with
              high-quality careers engagement. However, many struggle to source
              meaningful industry partners able to provide experiences that are
              scalable, engaging and aligned to future workforce needs.
            </p>
            <p>
              <strong>This presents a major opportunity for Leonardo.</strong><br />
              By developing a structured, future-facing partnership model with Evo
              Academy, Leonardo can become a benchmark example of what exceptional
              employer engagement looks like not through isolated interventions,
              but through a joined-up ecosystem of inspiration, exploration and
              career development.
            </p>
          </div>

          <aside aria-labelledby="gatsby-priorities-heading" className={styles.priorities}>
            <h3 className={styles.panelHeading} id="gatsby-priorities-heading">Gatsby priorities</h3>
            <ul>
              {priorities.map((priority) => <li key={priority}>{priority}</li>)}
            </ul>
          </aside>
        </article>
      </div>
    </section>
  );
}
