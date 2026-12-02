"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { visuals } from "@/lib/visuals";

/**
 * Plays the rendered 24s hero story MP4 (same output as render.py / video 2.mp4).
 */
export function HeroStoryVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduce) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <section className="w-full px-4 py-2" aria-label="Skill Axom story video">
      <div className="relative mx-auto h-[calc(100vh-32px)] max-h-[900px] min-h-[min(100vw,480px)] w-full overflow-hidden rounded-[24px] bg-[#07080b]">
        <video
          ref={videoRef}
          className="hero-video h-full w-full object-cover"
          src={visuals.heroStoryVideo}
          poster={visuals.heroStoryPoster}
          autoPlay={!reduce}
          muted
          loop
          playsInline
          controls={!!reduce}
          preload="auto"
        />
      </div>
    </section>
  );
}