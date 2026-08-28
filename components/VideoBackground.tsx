"use client";

import { useEffect, useRef } from "react";

export function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Belt-and-suspenders: some browsers need an explicit play() alongside
    // the autoPlay attribute, especially right after hydration.
    videoRef.current?.play().catch(() => {});
  }, []);

  return (
    <div className="fixed inset-0 z-[-50] w-screen h-screen overflow-hidden bg-[#050B14]">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/use_this_image_and_that_guy_mu.mp4" type="video/mp4" />
      </video>

      {/* Global cinematic scrim — one shared translucent layer keeps every
          section's text legible over the video, instead of stacking a
          separate opaque overlay per section. */}
      <div className="absolute inset-0 bg-[#050B14]/65" />
      <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 via-transparent to-indigo-500/10 mix-blend-screen" />
    </div>
  );
}
