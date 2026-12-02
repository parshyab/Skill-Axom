"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { t, type LocalizedString } from "@/lib/content-types";
import type { Locale } from "@/lib/site";

export function DemoGrid({
  locale,
  demos,
}: {
  locale: Locale;
  demos: Array<{
    id: string;
    caption: LocalizedString;
    embedUrl: string;
    thumbnail: string;
    platform: string;
  }>;
}) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {demos.map((demo) => {
        const playing = active === demo.id;
        const url = demo.embedUrl.startsWith("[")
          ? ""
          : demo.embedUrl;
        return (
          <figure
            key={demo.id}
            className="overflow-hidden rounded-2xl border border-mist bg-white"
          >
            <div className="relative aspect-video bg-mist">
              {playing && url ? (
                <iframe
                  title={t(demo.caption, locale)}
                  src={url}
                  className="h-full w-full"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="group relative flex h-full w-full items-center justify-center"
                  onClick={() => setActive(demo.id)}
                  aria-label={`Play: ${t(demo.caption, locale)}`}
                >
                  <Image
                    src={demo.thumbnail}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute inset-0 bg-tea/30 group-hover:bg-tea/40" />
                  <Play className="relative z-10 h-12 w-12 text-white" />
                </button>
              )}
            </div>
            <figcaption className="p-4 text-sm font-medium text-ink">
              {t(demo.caption, locale)}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
