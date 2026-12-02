"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { LAYERS, newDrive, smooth } from "../three/drive";
import { scrollToId } from "../SmoothScroll";
import Media, { BASE } from "../Media";

/**
 * Photographed layers, bottom → top. Units are fractions of the stack width (--W).
 * Tuned offline with burger-theory-assets/stack_preview.py.
 */
const STACK = [
  { n: "bottombun", label: "Brioche base", w: 1.0, bottom: 0, h: 0.5117, tilt: -2 },
  { n: "cheese2", label: "Second cheddar", w: 0.97, bottom: 0.1312, h: 0.454, tilt: 3 },
  { n: "patty", label: "Grilled beef patty", w: 0.98, bottom: 0.3584, h: 0.6039, tilt: -2.5 },
  { n: "cheese", label: "Aged cheddar", w: 0.97, bottom: 0.5111, h: 0.5193, tilt: 2.5 },
  { n: "sauce", label: "House sauce", w: 0.9, bottom: 0.7764, h: 0.3696, tilt: -3 },
  { n: "tomato", label: "Vine tomato", w: 0.98, bottom: 0.9149, h: 0.3626, tilt: 2 },
  { n: "lettuce", label: "Fresh lettuce", w: 1.08, bottom: 0.9998, h: 0.3136, tilt: -2 },
  { n: "topbun", label: "Toasted brioche", w: 0.98, bottom: 1.1145, h: 0.5782, tilt: 1.5 },
];
const STACK_H = 1.6927; // top of the top bun
const GAP = 0.25; // extra lift per layer when the burger comes apart

/** each character in its own span so it can rise in on a stagger */
export function Split({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="mr-[0.22em] inline-block whitespace-nowrap" aria-hidden>
          {[...w].map((c, j) => (
            <span key={j} className="ch inline-block">{c}</span>
          ))}
        </span>
      ))}
    </span>
  );
}

const CLAIMS = ["Real ingredients.", "No shortcuts.", "Just pure flavour."];

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const drive = useRef(newDrive());
  const list = useRef<HTMLOListElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const [film, setFilm] = useState(false);

  // with real footage: the hero is the filmed turntable, pushing in, then it dissolves into the photographed layers
  useEffect(() => {
    if (!film) return;
    const ctx = gsap.context(() => {
      gsap.set(".story-3d", { opacity: 0 });
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 } })
        .fromTo(".hero-film", { scale: 1 }, { scale: 1.5, duration: 0.2, ease: "none" }, 0)
        .to(".hero-film", { opacity: 0, filter: "blur(14px)", duration: 0.06, ease: "power1.in" }, 0.16)
        .to(".story-3d", { opacity: 1, duration: 0.06 }, 0.18)
        .set({}, {}, 1);
    }, root);
    return () => ctx.revert();
  }, [film]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // time-based opening — plays once, before any scroll
      gsap
        .timeline({ delay: 1.1 })
        .fromTo(".l1 .ch", { yPercent: 110, opacity: 0, filter: "blur(10px)" }, { yPercent: 0, opacity: 1, filter: "blur(0px)", stagger: 0.035, duration: 1.1, ease: "expo.out" })
        .to(".l1 .ch", { yPercent: -110, opacity: 0, filter: "blur(10px)", stagger: 0.02, duration: 0.7, ease: "expo.in" }, "+=1.3")
        .fromTo(".l2 .ch", { yPercent: 110, opacity: 0, filter: "blur(10px)" }, { yPercent: 0, opacity: 1, filter: "blur(0px)", stagger: 0.025, duration: 1.1, ease: "expo.out" }, "-=0.1")
        .fromTo(".hero-sub > *", { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1, ease: "expo.out" }, "-=0.6");

      // scroll timeline normalised to 0..1 across the whole pinned stage
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          onUpdate: (self) => {
            const p = self.progress, d = drive.current;
            d.push = smooth(0, 0.2, p);
            d.explode = smooth(0.2, 0.34, p);
            d.assemble = gsap.utils.clamp(0, 1, (p - 0.36) / 0.54);
            d.spin = d.push * 0.6;
            // light up the ingredient that just landed (bottom-up)
            const landed = Math.floor(d.assemble * 8.01);
            // photo stack: lift each layer apart, then let them land bottom-up
            const el = stack.current;
            if (el) {
              const W = el.offsetWidth;
              const settle = smooth(0.6, 1, d.assemble);
              const open = d.explode * (1 - settle);
              // shrink + recentre while apart so the tall exploded stack fits the frame
              const sc = 1 - 0.45 * open;
              // translate happens before scale, so the recentring offset must be scaled too
              el.style.transform = `translate(-50%, calc(-50% + ${(((STACK.length - 1) * GAP * W * open) / 2) * sc}px)) scale(${sc})`;
              el.querySelectorAll<HTMLElement>("[data-layer]").forEach((li, k) => {
                // landing windows: layer k lands over [0.1k, 0.1k + 0.25], so the top bun is down by 95%
                const apart = d.explode * (1 - smooth(k * 0.1, k * 0.1 + 0.25, d.assemble));
                li.style.transform = `translateY(${-k * GAP * W * apart}px) rotate(${STACK[k].tilt * apart}deg)`;
                li.style.setProperty("--apart", apart.toFixed(3));
              });
            }
            list.current?.querySelectorAll("li").forEach((li, i) => li.classList.toggle("on", 7 - i < landed));
          },
        },
      });
      tl.to(".hero-copy", { opacity: 0, y: -80, filter: "blur(12px)", duration: 0.08 }, 0.1)
        .to(".hero-cue", { opacity: 0, duration: 0.04 }, 0.02)
        .fromTo(".making-head", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.06 }, 0.24)
        .fromTo(".making-list", { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.06 }, 0.28);
      CLAIMS.forEach((_, i) => {
        const at = 0.37 + i * 0.18;
        tl.fromTo(`.claim-${i}`, { opacity: 0, y: 60, filter: "blur(14px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.05 }, at);
        if (i < 2) tl.to(`.claim-${i}`, { opacity: 0, y: -60, filter: "blur(14px)", duration: 0.05 }, at + 0.13);
      });
      tl.to(".making-head, .making-list", { opacity: 0, duration: 0.05 }, 0.93).set({}, {}, 1);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={root} className="relative h-[650vh]" aria-label="Burger Theory — the first bite and the making">
      {/* nav anchor where the burger starts coming apart */}
      <div id="making" className="absolute top-[125vh]" />

      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 55% at 50% 42%, #1c120b 0%, #0f0b08 45%, #090909 80%)" }} />

        <div className="story-3d absolute inset-0">
          {/* single spotlight cone over the stack */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-full w-[60vmin] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_70%_at_50%_0%,rgba(247,215,162,.16),transparent_70%)]" />
          <div
            ref={stack}
            className="absolute left-1/2 top-[46%] [--W:min(72vw,40svh)] md:top-[54%] will-change-transform md:[--W:min(40vw,46svh)]"
            style={{ width: "var(--W)", height: `calc(var(--W) * ${STACK_H})`, transform: "translate(-50%, -50%)" }}
            role="img"
            aria-label="A double cheeseburger built from eight layers"
          >
            {STACK.map((l, k) => (
              <div
                key={l.n}
                data-layer
                className="absolute will-change-transform"
                style={{ left: `calc(50% - var(--W) * ${l.w / 2})`, bottom: `calc(var(--W) * ${l.bottom})`, width: `calc(var(--W) * ${l.w})`, height: `calc(var(--W) * ${l.h})`, zIndex: k }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- transparent cut-outs, sized by the stack, no optimiser needed */}
                <img src={`${BASE}/media/layers/${l.n}.webp`} alt="" className="float-layer h-full w-full object-fill drop-shadow-[0_18px_22px_rgba(0,0,0,.55)]" style={{ animationDelay: `${-k * 0.7}s` }} decoding="async" />
              </div>
            ))}
          </div>
        </div>
        <div className="hero-film absolute inset-0 origin-[50%_45%] will-change-transform">
          <Media name="hero" alt="Double cheeseburger turning slowly under a single spotlight" priority onReady={(s) => setFilm(s !== "none")} fallback={null} />
        </div>
        <div className="vignette pointer-events-none absolute inset-0" />
        {/* scrim so the headline reads over real footage */}
        <div className="hero-copy pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-ink via-ink/70 to-transparent" />

        {/* 01 — HERO */}
        <div className="hero-copy absolute inset-x-0 bottom-[6vh] z-10 px-6 text-center">
          <h1 className="display relative mx-auto text-[clamp(2.6rem,9vw,9.5rem)]">
            <span className="block overflow-hidden"><Split text="Not just a burger." className="l1 block" /></span>
            <span className="absolute inset-x-0 top-0 block overflow-hidden">
              <Split text="It's a whole" className="l2 block" />
              <Split text="different craving." className="l2 block molten" />
            </span>
          </h1>
          <div className="hero-sub mt-[clamp(5rem,11vw,11rem)] flex flex-col items-center gap-6">
            <p className="text-sm tracking-[0.35em] uppercase text-cream/70 md:text-base">Crafted fresh. Stacked bold. Served hot.</p>
            <button onClick={() => scrollToId("menu")} className="cta">
              Explore the menu <span aria-hidden>→</span>
            </button>
          </div>
        </div>
        <div className="hero-cue absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-[10px] tracking-[0.4em] text-cream/40 uppercase md:block">Scroll</div>

        {/* 02 — THE MAKING */}
        <div className="making-head absolute left-6 top-24 z-10 opacity-0 md:left-12 md:top-28">
          <p className="eyebrow">02 — The making</p>
          <p className="mt-3 max-w-[16rem] text-sm text-cream/55">Eight layers. Each one chosen, prepped and stacked by hand.</p>
        </div>
        <ol ref={list} className="making-list absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 space-y-3 text-right opacity-0 md:block md:right-12">
          {LAYERS.map((l, i) => (
            <li key={l} className="flex items-center justify-end gap-4 text-xs tracking-[0.2em] uppercase text-cream/25 transition-colors duration-500 [&.on]:text-cream">
              {l}
              <span className="tabular-nums text-gold/70">{String(i + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ol>
        {CLAIMS.map((c, i) => (
          <h2
            key={c}
            className={`claim-${i} display absolute bottom-[8vh] left-6 z-10 max-w-[90vw] text-[clamp(2.2rem,6vw,6.5rem)] opacity-0 md:bottom-auto md:left-12 md:top-1/2 md:max-w-[34vw] md:-translate-y-1/2 ${i === 2 ? "molten" : ""}`}
          >
            {c}
          </h2>
        ))}
      </div>
    </section>
  );
}
