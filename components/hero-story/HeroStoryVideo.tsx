"use client";

import { useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { visuals } from "@/lib/visuals";

function tryPlay(video: HTMLVideoElement) {
  video.muted = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "true");
  return video.play();
}

/**
 * Plays the rendered 24s hero story MP4 below the home hero, edge to edge.
 */
export function HeroStoryVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  const playIfAllowed = useCallback(() => {
    const video = videoRef.current;
    if (!video || reduce) return;
    void tryPlay(video).catch(() => undefined);
  }, [reduce]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduce) return;

    playIfAllowed();
    video.addEventListener("loadeddata", playIfAllowed);
    video.addEventListener("canplay", playIfAllowed);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          playIfAllowed();
        } else {
          video.pause();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px 8% 0px" },
    );
    io.observe(video);

    return () => {
      video.removeEventListener("loadeddata", playIfAllowed);
      video.removeEventListener("canplay", playIfAllowed);
      io.disconnect();
    };
  }, [reduce, playIfAllowed]);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") playIfAllowed();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [playIfAllowed]);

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
          disablePictureInPicture
          onLoadedData={playIfAllowed}
        />
      </div>
    </section>
  );
}