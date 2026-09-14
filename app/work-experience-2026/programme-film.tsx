"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./work-experience.module.css";

export default function ProgrammeFilm() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={styles.filmPlayer}>
      {playing ? (
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          src="https://www.youtube-nocookie.com/embed/yK3cG6k9e2Y?autoplay=1"
          title="Evo Academy work experience video"
        />
      ) : (
        <button aria-label="Play work experience video" className={styles.filmPlay} onClick={() => setPlaying(true)} type="button">
          <Image alt="" className={styles.filmPoster} fill sizes="(max-width: 767px) 90vw, 88vw" src="/wex-group.jpeg" />
          <span className={styles.filmPlayLabel}><span aria-hidden="true">▶</span> Play video</span>
        </button>
      )}
    </div>
  );
}
