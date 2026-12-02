"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Media, { Glow } from "../Media";
import { Burger, MENU, money, useCart } from "../Cart";

function Card({ b, i }: { b: Burger; i: number }) {
  const { add } = useCart();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 180, damping: 18 });
  const glare = useTransform([mx, my], ([x, y]: number[]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(245,176,46,.18), transparent 55%)`);

  return (
    <motion.article
      className="menu-card group relative flex w-full shrink-0 flex-col md:w-[min(34vw,520px)]"
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => (mx.set(0.5), my.set(0.5))}
    >
      <div className="relative aspect-[4/5] overflow-hidden border border-cream/[0.07] bg-[radial-gradient(ellipse_at_50%_55%,#22160d_0%,#0d0b09_70%)]">
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110">
          <Media name={b.id} alt={b.name} video={false} fit="cover" sizes="(min-width:768px) 34vw, 100vw" className="blend" fallback={<Glow tone={i % 2 ? "gold" : "ember"} label={`media/${b.id}.png`} />} />
        </div>
        <motion.div className="pointer-events-none absolute inset-0" style={{ background: glare }} />
        <span className="absolute left-5 top-5 text-[10px] tracking-[0.3em] uppercase text-cream/50">{String(i + 1).padStart(2, "0")} — {b.tag}</span>
      </div>
      <div className="flex items-start justify-between gap-6 pt-6">
        <div>
          <h3 className="display text-3xl md:text-4xl">{b.name}</h3>
          <p className="mt-2 max-w-xs text-sm text-cream/60">{b.desc}</p>
        </div>
        <p className="pt-1 text-lg font-bold tabular-nums text-gold">{money(b.price)}</p>
      </div>
      <button onClick={() => add(b.id)} className="cta mt-6 self-start" aria-label={`Add ${b.name} to order`}>
        Add to order <span aria-hidden>+</span>
      </button>
    </motion.article>
  );
}

export default function Menu() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const t = track.current!;
      gsap.to(t, {
        x: () => -(t.scrollWidth - innerWidth),
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${t.scrollWidth - innerWidth}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
    });
    const ctx = gsap.context(() => {
      gsap.from(".menu-card", { y: 80, opacity: 0, stagger: 0.1, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
    }, root);
    return () => (mm.revert(), ctx.revert());
  }, []);

  return (
    <section id="menu" ref={root} className="relative overflow-hidden py-24 md:flex md:h-screen md:items-center md:py-0" aria-labelledby="menu-title">
      <div ref={track} className="flex flex-col gap-20 px-6 md:flex-row md:items-center md:gap-16 md:px-12">
        <header className="shrink-0 md:w-[30vw]">
          <p className="eyebrow">05 — The burger collection</p>
          <h2 id="menu-title" className="display mt-5 text-[clamp(3rem,8vw,8rem)]">
            Five<br />theories.<br /><span className="molten">One truth.</span>
          </h2>
          <p className="mt-6 max-w-xs text-cream/60">Every burger on brioche, every patty ground in-house this morning.</p>
        </header>
        {MENU.map((b, i) => (
          <Card key={b.id} b={b} i={i} />
        ))}
        <div className="hidden w-[8vw] shrink-0 md:block" />
      </div>
    </section>
  );
}
