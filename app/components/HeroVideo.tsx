"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;

    const playVideo = () => {
      if (document.visibilityState !== "visible" || !video.paused || video.readyState < HTMLMediaElement.HAVE_METADATA) return;
      void video.play().catch(() => undefined);
    };
    const onPause = () => {
      window.setTimeout(playVideo, 120);
    };
    const onEnded = () => {
      video.currentTime = 0;
      video.muted = true;
      void video.play().catch(() => undefined);
    };

    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onEnded);
    video.addEventListener("loadedmetadata", playVideo);
    video.addEventListener("canplay", playVideo);
    document.addEventListener("visibilitychange", playVideo);
    window.addEventListener("pageshow", playVideo);
    window.addEventListener("pointerdown", playVideo, { passive: true });
    window.addEventListener("touchstart", playVideo, { passive: true });
    playVideo();

    return () => {
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("loadedmetadata", playVideo);
      video.removeEventListener("canplay", playVideo);
      document.removeEventListener("visibilitychange", playVideo);
      window.removeEventListener("pageshow", playVideo);
      window.removeEventListener("pointerdown", playVideo);
      window.removeEventListener("touchstart", playVideo);
    };
  }, []);

  return <><video ref={videoRef} className="hero-video" autoPlay loop muted playsInline preload="auto" poster="/hero-cats-poster.jpg" aria-label="Trzy koty siedzące obok siebie w domu"><source src="/hero-cats.mp4" type="video/mp4" /><source src="/hero-cats.webm" type="video/webm" /><img src="/hero-cats-poster.jpg" alt="Trzy koty siedzące obok siebie w domu" /></video><div className="hero-video-mobile-poster" role="img" aria-label="Trzy koty siedzące obok siebie w domu" /></>;
}
