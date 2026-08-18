"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./page.module.css";

export default function VideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section aria-label="The future of work experience film" className={styles.videoSection} id="why">
      <Image
        alt="The Future of Work Experience film poster"
        className={styles.videoPoster}
        fill
        loading="eager"
        sizes="100vw"
        src="/figma-assets/raw-08.png"
      />
      <div className={styles.videoShade} />

      {isPlaying ? (
        <div className={styles.videoEmbed}>
          <iframe
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            src="https://player.vimeo.com/video/1163213040?autoplay=1&title=0&byline=0&portrait=0"
            title="Innovative Pilot: Centralised Work Experience"
          />
          <button aria-label="Close video" className={styles.closeVideo} onClick={() => setIsPlaying(false)} type="button">
            <span aria-hidden="true">×</span>
          </button>
        </div>
      ) : (
        <button
          aria-label="Play The Future of Work Experience film"
          className={styles.playButton}
          onClick={() => setIsPlaying(true)}
          type="button"
        >
          <Image alt="" height={77} src="/figma-assets/svg-08.svg" unoptimized width={89} />
        </button>
      )}
    </section>
  );
}
