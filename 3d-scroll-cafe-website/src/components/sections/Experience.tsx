"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Media from "../Media";

/** pendant lights glowing in the dark: shown until cafe footage exists */
function Pendants() {
  return (
    <div className="absolute inset-0" aria-hidden>
      {[12, 28, 44, 60, 76, 90].map((l, i) => (
        <div key={i} className="absolute top-0" style={{ left: `${l}%` }}>
          <div className="mx-auto h-[22vh] w-px bg-cream/15" style={{ height: `${16 + (i % 3) * 6}vh` }} />
          <div className="-ml-6 h-5 w-12 rounded-t-full bg-[#2a1d12]" />
          <div className="-ml-[18vmin] -mt-2 h-[36vmin] w-[36vmin] rounded-full bg-[radial-gradient(circle,rgba(245,176,46,.35),rgba(232,97,26,.08)_45%,transparent_70%)] blur-xl" />
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#1a110a] to-transparent" />
    </div>
  );
}

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 } })
        .fromTo(".ex-media", { scale: 1.3, filter: "brightness(.3)" }, { scale: 1, filter: "brightness(.75)", duration: 1, ease: "none" })
        .fromTo(".ex-l1", { opacity: 0, y: 80, filter: "blur(14px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.3 }, 0.15)
        .fromTo(".ex-l2", { opacity: 0, y: 80, filter: "blur(14px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.3 }, 0.4)
        .fromTo(".ex-facts > *", { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.2 }, 0.65);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="cafe" ref={root} className="relative h-[260vh]" aria-labelledby="ex-title">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="ex-media absolute inset-0">
          <Media name="cafe" alt="Inside Burger Theory: pendant lights, open kitchen, people sharing burgers" fallback={<Pendants />} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="eyebrow mb-6">06 — The experience</p>
          <h2 id="ex-title" className="display text-[clamp(3rem,12vw,12.5rem)]">
            <span className="ex-l1 block">Good food.</span>
            <span className="ex-l2 molten block">Better company.</span>
          </h2>
          <ul className="ex-facts mt-12 flex flex-wrap justify-center gap-x-10 gap-y-3 text-[11px] tracking-[0.3em] uppercase text-cream/60">
            <li>Open kitchen</li>
            <li>64 seats</li>
            <li>Late till 1 am</li>
            <li>Vinyl on weekends</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
