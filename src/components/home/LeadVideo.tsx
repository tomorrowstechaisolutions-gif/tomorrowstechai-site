"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Homepage lead video. Only the poster loads with the page; the MP4 is not
 * requested until someone presses play.
 */
export function LeadVideo() {
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  // The play button unmounts on click, so hand keyboard focus to the player.
  useEffect(() => {
    if (playing) video.current?.focus();
  }, [playing]);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-[color:var(--color-border)] bg-black">
      {playing ? (
        <video
          ref={video}
          className="absolute inset-0 h-full w-full"
          src="/video/ttai-lead.mp4"
          poster="/video/ttai-lead-poster.jpg"
          controls
          autoPlay
          playsInline
        >
          <track kind="captions" src="/video/ttai-lead.en.vtt" srcLang="en" label="English" />
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label="Play video: what Tomorrow’s Tech AI builds, 1 minute 4 seconds"
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          <Image
            src="/video/ttai-lead-poster.jpg"
            alt=""
            fill
            sizes="(max-width: 1152px) 92vw, 1104px"
            className="object-cover"
          />
          {/* Sits beside the web address in the poster, clear of the text and the face. */}
          <span className="absolute left-[39.5%] top-[79%] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-[color:var(--color-blue)] text-white shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition-transform group-hover:scale-105 md:h-24 md:w-24">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-7 w-7 translate-x-0.5 md:h-12 md:w-12">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2.5 py-1 text-[13px] font-medium tabular-nums text-white md:bottom-5 md:right-5">
            1:04
          </span>
        </button>
      )}
    </div>
  );
}
