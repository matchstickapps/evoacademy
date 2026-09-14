"use client";

import { createElement, useEffect, useRef, useState } from "react";
import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";
import styles from "./motion.module.css";

type Variant = "rise" | "fall" | "left" | "right" | "pop" | "fade" | "tilt" | "draw";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Fires once, when the element first scrolls into view. Elements are painted
 * hidden, so anything without JS or with reduced motion is shown immediately.
 */
function useInView<T extends HTMLElement>(threshold: number) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // No observer, or the reader asked for less motion: show it straight away.
    // Deferring by a frame keeps the state update out of the effect body.
    if (reducedMotion() || !("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { inView, ref };
}

type MotionStyle = CSSProperties & Record<`--${string}`, string | number>;

type RevealProps = {
  as?: ElementType;
  children?: ReactNode;
  className?: string;
  /** Milliseconds to hold before this element starts moving. */
  delay?: number;
  duration?: number;
  /** Extra rotation the layout already applies, kept through the animation. */
  rotate?: string;
  style?: CSSProperties;
  threshold?: number;
  variant?: Variant;
} & Omit<HTMLAttributes<HTMLElement>, "style">;

export function Reveal({
  as = "div",
  children,
  className = "",
  delay = 0,
  duration,
  rotate,
  style,
  threshold = 0,
  variant = "rise",
  ...rest
}: RevealProps) {
  const { inView, ref } = useInView<HTMLElement>(threshold);

  const motionStyle: MotionStyle = { ...style };
  if (delay) motionStyle["--reveal-delay"] = `${delay}ms`;
  if (duration) motionStyle["--reveal-duration"] = `${duration}ms`;
  if (rotate) motionStyle["--rot"] = rotate;

  return createElement(
    as,
    {
      ...rest,
      "data-reveal": "",
      className: [styles.reveal, styles[variant], inView ? styles.inView : "", className]
        .filter(Boolean)
        .join(" "),
      ref,
      style: motionStyle,
    },
    children,
  );
}

type StaggerProps = RevealProps & { step?: number };

/** Reveals its direct children one after another. */
export function Stagger({
  as = "div",
  children,
  className = "",
  delay = 0,
  duration,
  step = 90,
  style,
  threshold = 0,
  variant = "rise",
  ...rest
}: StaggerProps) {
  const { inView, ref } = useInView<HTMLElement>(threshold);

  const motionStyle: MotionStyle = { ...style, "--stagger": `${step}ms` };
  if (delay) motionStyle["--reveal-delay"] = `${delay}ms`;
  if (duration) motionStyle["--reveal-duration"] = `${duration}ms`;

  return createElement(
    as,
    {
      ...rest,
      "data-stagger": "",
      className: [
        styles.stagger,
        variant === "pop" ? styles.staggerPop : "",
        inView ? styles.inView : "",
        className,
      ]
        .filter(Boolean)
        .join(" "),
      ref,
      style: motionStyle,
    },
    children,
  );
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Counts up to `value` the first time it scrolls into view. */
export function CountUp({
  className = "",
  duration = 1400,
  value,
}: {
  className?: string;
  duration?: number;
  value: number;
}) {
  const { inView, ref } = useInView<HTMLSpanElement>(0.4);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    // `display` already starts at the final value, so reduced motion is a no-op.
    if (!inView || reducedMotion()) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(easeOut(progress) * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    // The first frame writes 0, so there is no need to reset state up front.
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, inView, value]);

  return (
    <span className={`${styles.counter} ${className}`} ref={ref}>
      {display}
    </span>
  );
}

/** Thin reading-progress rail pinned to the top of the viewport. */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const bar = barRef.current;
      if (!bar) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
      bar.style.transform = `scaleX(${progress})`;
      setVisible(window.scrollY > 120);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className={styles.progressTrack}>
      <div className={`${styles.progressBar} ${visible ? styles.progressVisible : ""}`} ref={barRef} />
    </div>
  );
}

/**
 * Publishes the pointer position as `--px` / `--py` (both -1 to 1) so CSS can
 * drift the layer with the cursor. Mouse-only: touch devices get nothing.
 */
export function ParallaxLayer({
  children,
  className = "",
  ...rest
}: { children?: ReactNode; className?: string } & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let px = 0;
    let py = 0;

    const apply = () => {
      frame = 0;
      node.style.setProperty("--px", px.toFixed(3));
      node.style.setProperty("--py", py.toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      px = (event.clientX / window.innerWidth) * 2 - 1;
      py = (event.clientY / window.innerHeight) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className={className} ref={ref} {...rest}>
      {children}
    </div>
  );
}

/**
 * Infinite marquee. The word list is repeated until a track is comfortably
 * wider than any viewport, then the whole track is duplicated so the -100%
 * scroll loops without a seam.
 */
export function Ticker({ items, repeat = 6 }: { items: string[]; repeat?: number }) {
  const words = Array.from({ length: repeat }, () => items).flat();

  const track = (
    <div aria-hidden="true" className={styles.tickerTrack}>
      {words.map((item, index) => (
        <span className={styles.tickerItem} key={`${item}-${index}`}>
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div className={styles.ticker} role="presentation">
      {track}
      {track}
    </div>
  );
}
