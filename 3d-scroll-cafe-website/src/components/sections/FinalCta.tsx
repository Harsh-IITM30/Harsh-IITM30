"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import LazyBurger from "../three/LazyBurger";
import Media from "../Media";
import { scrollToId } from "../SmoothScroll";
import { useCart } from "../Cart";

export default function FinalCta() {
  const root = useRef<HTMLElement>(null);
  const { count, open } = useCart();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".fc-line",
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.12, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 55%" } },
      );
      gsap.fromTo(".fc-btns > *", { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 1, delay: 0.5, scrollTrigger: { trigger: root.current, start: "top 55%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="visit" ref={root} className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden py-24" aria-labelledby="fc-title">
      <div className="absolute inset-x-0 top-0 h-[70vh]">
        <Media name="hero" alt="A double cheeseburger floating in the dark" className="blend" fallback={<LazyBurger />} />
      </div>
      <div className="relative z-10 mt-[42vh] px-6 text-center">
        <p className="eyebrow mb-6">07 — Give in to the craving</p>
        <h2 id="fc-title" className="display text-[clamp(2.6rem,8.5vw,9rem)]">
          <span className="block overflow-hidden"><span className="fc-line block">Your next</span></span>
          <span className="block overflow-hidden"><span className="fc-line block">favourite bite</span></span>
          <span className="block overflow-hidden"><span className="fc-line molten block">is waiting.</span></span>
        </h2>
        <div className="fc-btns mt-12 flex flex-wrap justify-center gap-4">
          <button className="cta cta-solid" onClick={() => (count ? open() : scrollToId("menu"))}>
            Order your burger <span aria-hidden>→</span>
          </button>
          <button className="cta" onClick={() => scrollToId("location")}>Find our café</button>
        </div>
      </div>
    </section>
  );
}
