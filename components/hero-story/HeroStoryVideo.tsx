"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { visuals } from "@/lib/visuals";
import {
  HERO_SHOTS,
  activeShotIndexAtMs,
  shotStartSec,
} from "@/lib/hero-story/config";
import { HeroStoryStepRail } from "@/components/hero-story/HeroStoryStepRail";

/**
 * Plays the rendered 24s hero story MP4; step rail seeks to each shot segment.
 */
export function HeroStoryVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [shotIndex, setShotIndex] = useState(0);
  const scrubbingRef = useRef(false);

  const seekToShot = useCallback((index: number) => {
    const video = videoRef.current;
    if (!video || !HERO_SHOTS[index]) return;
    scrubbingRef.current = true;
    setShotIndex(index);
    video.currentTime = shotStartSec(index) + 0.04;
    void video.play().catch(() => undefined);
    window.setTimeout(() => {
      scrubbingRef.current = false;
    }, 400);
  }, []);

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

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTimeUpdate = () => {
      if (scrubbingRef.current) return;
      const ms = video.currentTime * 1000;
      setShotIndex(activeShotIndexAtMs(ms));
    };

    video.addEventListener("timeupdate", onTimeUpdate);
    return () => video.removeEventListener("timeupdate", onTimeUpdate);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowLeft" && e.key !== "ArrowRight") {
        return;
      }
      const el = videoRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      e.preventDefault();
      const delta =
        e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
      const next = Math.min(
        HERO_SHOTS.length - 1,
        Math.max(0, shotIndex + delta),
      );
      seekToShot(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shotIndex, seekToShot]);

  return (
    <section className="w-full" aria-label="Skill Axom story video">
      <div className="relative h-[100dvh] min-h-[480px] w-full bg-[#07080b]">
        <video
          ref={videoRef}
          className="hero-video-full h-full w-full"
          src={visuals.heroStoryVideo}
          poster={visuals.heroStoryPoster}
          autoPlay={!reduce}
          muted
          loop
          playsInline
          controls={!!reduce}
          preload="auto"
        />

        <HeroStoryStepRail
          className="absolute left-3 top-5 z-20 md:left-6 md:top-8"
          activeIndex={shotIndex}
          onSelect={seekToShot}
        />
      </div>
    </section>
  );
}