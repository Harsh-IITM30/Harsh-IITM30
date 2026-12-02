"use client";

import Image from "next/image";
import { ReactNode, useEffect, useRef, useState } from "react";

/** sub-path prefix for public files (GitHub Pages); next/image does not add it to unoptimized srcs */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Tries media/<name>.mp4, then media/<name>.jpg, then renders `fallback`.
 * Drop Google Flow exports into public/media and they appear with no code change.
 * Videos only play while on screen.
 */
export default function Media({
  name,
  alt,
  fallback,
  video = true,
  className = "",
  fit = "cover",
  priority = false,
  sizes = "100vw",
  onReady,
}: {
  name: string;
  alt: string;
  fallback: ReactNode;
  video?: boolean;
  className?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  sizes?: string;
  /** reports which source was found, so a section can adapt its choreography */
  onReady?: (stage: "video" | "image" | "none") => void;
}) {
  const [stage, setStage] = useState<"probe" | "video" | "image" | "none">("probe");
  const ref = useRef<HTMLVideoElement>(null);

  // probe on mount: error events on SSR'd media can fire before hydration and get lost
  useEffect(() => {
    let alive = true;
    const has = (u: string) => fetch(u, { method: "HEAD" }).then((r) => r.ok, () => false);
    (async () => {
      const s = video && (await has(`${BASE}/media/${name}.mp4`)) ? "video" : (await has(`${BASE}/media/${name}.jpg`)) ? "image" : "none";
      if (!alive) return;
      setStage(s);
      onReady?.(s);
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- probe once per source
  }, [name, video]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      rootMargin: "200px",
    });
    io.observe(v);
    return () => io.disconnect();
  }, [stage]);

  const fitCls = fit === "cover" ? "object-cover" : "object-contain";

  if (stage === "probe") return null;

  if (stage === "video")
    return (
      <video
        ref={ref}
        className={`absolute inset-0 h-full w-full ${fitCls} ${className}`}
        src={`${BASE}/media/${name}.mp4`}
        muted
        loop
        playsInline
        autoPlay={priority}
        preload={priority ? "auto" : "metadata"}
        aria-label={alt}
        onError={() => setStage("image")}
      />
    );
  if (stage === "image")
    return (
      <Image
        src={`${BASE}/media/${name}.jpg`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`${fitCls} ${className}`}
        onError={() => setStage("none")}
      />
    );
  return <>{fallback}</>;
}

/** warm abstract glow used while real footage is missing */
export function Glow({ label, tone = "ember" }: { label?: string; tone?: "ember" | "gold" }) {
  const c = tone === "ember" ? "232,97,26" : "245,176,46";
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl animate-pulse"
        style={{ background: `radial-gradient(circle, rgba(${c},.45), rgba(${c},.08) 55%, transparent 70%)` }}
      />
      {label && (
        <span className="absolute bottom-6 right-6 text-[10px] tracking-[0.3em] text-cream/30 uppercase">{label}</span>
      )}
    </div>
  );
}
