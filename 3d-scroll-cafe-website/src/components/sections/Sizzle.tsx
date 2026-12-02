"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Media, { Glow } from "../Media";

const SHOTS = [
  { name: "grill", title: "On the grill", copy: "Seared over open flame. Cheddar melts as it lands.", alt: "Beef patty sizzling on a cast-iron grill" },
  { name: "sauce", title: "The sauce", copy: "Our house sauce, applied by hand, never by machine.", alt: "Chef drizzling signature sauce onto a patty" },
  { name: "slice", title: "Cut to order", copy: "Tomatoes and lettuce sliced minutes before service.", alt: "Knife slicing a ripe tomato" },
  { name: "assemble", title: "Stacked by hand", copy: "Every burger built by one cook, start to finish.", alt: "Chef's hands placing the top bun on a burger" },
];

export default function Sizzle() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 } });
      tl.fromTo(".sz-h1", { opacity: 0, y: 80, filter: "blur(16px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.5 })
        .to(".sz-h1", { opacity: 0, y: -80, filter: "blur(16px)", duration: 0.4 }, 0.9);
      SHOTS.forEach((_, i) => {
        const at = 0.6 + i * 1.1;
        if (i > 0)
          tl.fromTo(`.sz-shot-${i}`, { clipPath: "circle(0% at 50% 60%)" }, { clipPath: "circle(120% at 50% 60%)", duration: 0.8, ease: "power2.inOut" }, at - 0.4);
        tl.fromTo(`.sz-shot-${i} .sz-media`, { scale: 1.25 }, { scale: 1, duration: 1.5, ease: "none" }, at - 0.4)
          .fromTo(`.sz-cap-${i}`, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25 }, at + 0.1)
          .to(`.sz-cap-${i}`, { opacity: 0, y: -30, duration: 0.25 }, at + 0.8);
      });
      tl.fromTo(".sz-h2", { opacity: 0, y: 80, filter: "blur(16px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.5 }, 4.9).set({}, {}, 5.6);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="kitchen" ref={root} className="relative h-[520vh]" aria-labelledby="sz-title">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {SHOTS.map((s, i) => (
          <div key={s.name} className={`sz-shot-${i} absolute inset-0`} style={i ? { clipPath: "circle(0% at 50% 60%)" } : undefined}>
            <div className="sz-media absolute inset-0">
              <Media name={s.name} alt={s.alt} fallback={<Glow tone={i % 2 ? "gold" : "ember"} label={`media/${s.name}.mp4`} />} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/70" />
            <div className={`sz-cap-${i} absolute bottom-[9vh] left-6 z-10 max-w-sm opacity-0 md:left-12`}>
              <p className="eyebrow">{String(i + 1).padStart(2, "0")} / 04</p>
              <h3 className="display mt-3 text-4xl md:text-6xl">{s.title}</h3>
              <p className="mt-3 text-cream/70">{s.copy}</p>
            </div>
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 text-center">
          <h2 id="sz-title" className="sz-h1 display text-[clamp(3rem,12vw,13rem)] opacity-0">
            <span className="eyebrow mb-6 block text-[0.72rem] tracking-[0.32em]">04 — Behind the grill</span>
            Made fresh.<span className="sr-only"> Never rushed.</span>
          </h2>
          <p className="sz-h2 display molten absolute text-[clamp(3rem,12vw,13rem)] opacity-0" aria-hidden>Never rushed.</p>
        </div>
      </div>
    </section>
  );
}
