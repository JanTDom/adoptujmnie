"use client";
import { useState } from "react";

export default function SafeImage({ src, fallback = "/hero.jpg", alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & { fallback?: string }) {
  const [current, setCurrent] = useState(src);
  return <img {...props} src={current || fallback} alt={alt} onError={() => { if (current !== fallback) setCurrent(fallback); }} />;
}
