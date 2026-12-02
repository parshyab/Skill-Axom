"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { visuals } from "@/lib/visuals";

/**
 * Plays the rendered 24s hero story MP4 below the home hero, edge to edge.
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
    <section className="w-full bg-[#07080b]" aria-label="Skill Axom story video">
      <div className="relative aspect-video w-full">
        <video
          ref={videoRef}
          className="hero-video-full absolute inset-0 h-full w-full"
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