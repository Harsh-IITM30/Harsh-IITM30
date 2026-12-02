"use client";

import { ReactNode, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/** anchor navigation that goes through Lenis when it's running */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.6 });
  else el.scrollIntoView({ behavior: "smooth" });
}

/** true on touch/small/low-core devices or when the user asked for less motion */
export function useLite() {
  const [lite, setLite] = useState(false);
  useEffect(() => {
    const coarse = matchMedia("(pointer: coarse)").matches && innerWidth < 900;
    const weak = (navigator.hardwareConcurrency || 8) <= 4;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setLite(coarse || weak || reduced);
  }, []);
  return lite;
}

/** null until checked; false → render the non-WebGL fallback */
export function useWebGL() {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    const c = document.createElement("canvas");
    setOk(!!(c.getContext("webgl2") || c.getContext("webgl")));
  }, []);
  return ok;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // the story is told from the top: never resume mid-film on reload
    history.scrollRestoration = "manual";
    if (!location.hash) scrollTo(0, 0);

    // Trigger positions are measured once at mount, often before fonts/media settle,
    // which left sections that never animated. Re-measure whenever the page height changes.
    ScrollTrigger.config({ ignoreMobileResize: true });
    let t: ReturnType<typeof setTimeout>;
    const refresh = () => {
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    document.fonts?.ready.then(refresh);
    addEventListener("load", refresh);

    let raf: ((time: number) => void) | null = null;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      raf = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }
    refresh();
    return () => {
      clearTimeout(t);
      ro.disconnect();
      removeEventListener("load", refresh);
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  return <>{children}</>;
}
