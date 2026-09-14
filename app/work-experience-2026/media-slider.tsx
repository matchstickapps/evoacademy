"use client";

import Image from "next/image";
import { useState } from "react";
import type { MediaSlide } from "@/lib/work-experience";
import styles from "./work-experience.module.css";

type MediaSliderProps = {
  presentationUrl?: string;
  slides: MediaSlide[];
  teamName: string;
};

export default function MediaSlider({ presentationUrl, slides, teamName }: MediaSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const showSlide = (index: number) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  const activeSlide = slides[activeIndex];

  return (
    <div
      aria-label={`${teamName} project media`}
      className={styles.mediaSlider}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") showSlide(activeIndex - 1);
        if (event.key === "ArrowRight") showSlide(activeIndex + 1);
      }}
      role="region"
      tabIndex={0}
    >
      <div className={styles.mediaStage}>
        {activeSlide.type === "image" ? (
          <Image
            alt={activeSlide.alt}
            fill
            key={activeIndex}
            priority={activeIndex === 0}
            sizes="(max-width: 767px) 92vw, 74vw"
            src={activeSlide.src}
          />
        ) : (
          <iframe
            allow="fullscreen; picture-in-picture; autoplay"
            allowFullScreen
            key={activeIndex}
            loading="lazy"
            src={activeSlide.src + (activeSlide.src.includes("?") ? "&" : "?") + "muted=1"}
            title={activeSlide.title}
          />
    
        )}

        <button
          aria-label="Previous slide"
          className={`${styles.sliderArrow} ${styles.sliderArrowPrevious}`}
          onClick={() => showSlide(activeIndex - 1)}
          type="button"
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          aria-label="Next slide"
          className={`${styles.sliderArrow} ${styles.sliderArrowNext}`}
          onClick={() => showSlide(activeIndex + 1)}
          type="button"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div aria-label="Choose slide" className={styles.sliderDots} role="group">
        {slides.map((slide, index) => (
          <button
            aria-label={`Show slide ${index + 1}: ${slide.type}`}
            aria-pressed={index === activeIndex}
            className={index === activeIndex ? styles.sliderDotActive : styles.sliderDot}
            key={`${slide.src}-${index}`}
            onClick={() => showSlide(index)}
            type="button"
          />
        ))}
      </div>
      <div className={styles.sliderMeta}>
        <p aria-live="polite" className={styles.sliderStatus}>
          {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </p>
        {presentationUrl ? (
          <a
            className={styles.presentationLink}
            href={presentationUrl}
            rel="noreferrer"
            target="_blank"
          >
            <span>View/Download presentation</span>
            <span aria-hidden="true" className={styles.presentationLinkArrow}>
              ↗
            </span>
          </a>
        ) : null}
      </div>
    </div>
  );
}
