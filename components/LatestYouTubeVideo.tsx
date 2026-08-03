"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface VideoData {
  videoId: string;
  embedUrl: string;
  watchUrl: string;
}

const FALLBACK_VIDEO_ID = "98ZX2lK59Mg";
const FALLBACK_EMBED_URL = `https://www.youtube.com/embed/${FALLBACK_VIDEO_ID}`;

export function LatestYouTubeVideo() {
  const [embedUrl, setEmbedUrl] = useState(FALLBACK_EMBED_URL);

  useEffect(() => {
    async function fetchLatestVideo() {
      try {
        const response = await fetch("/api/latest-youtube-video");
        if (!response.ok) {
          throw new Error("Failed to fetch latest video");
        }
        const data: VideoData = await response.json();
        setEmbedUrl(data.embedUrl);
      } catch (err) {
        console.error("Error fetching latest YouTube video:", err);
        // Keep the fallback on error
      }
    }

    fetchLatestVideo();
  }, []);

  return (
    <div>
      <p className="label-tag mb-4">Latest Video</p>
      <div className="relative w-full overflow-hidden rounded-sm bg-stone-900" style={{ aspectRatio: "16/9" }}>
        <iframe
          src={embedUrl}
          title="Devon Gilliam latest YouTube video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
      <p className="mt-4 text-sm text-stone-400 leading-relaxed">
        I&apos;m consistently posting weekly content on my YouTube channel oriented around self-transformation, psychology, and spirituality.{" "}
        <Link href="https://youtube.com/@devongilliamyt" target="_blank" className="underline underline-offset-2 text-stone-300 hover:text-stone-100 transition-colors">
          Check it out here!
        </Link>
      </p>
    </div>
  );
}
