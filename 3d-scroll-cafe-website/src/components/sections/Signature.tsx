"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import Media from "../Media";
import LazyBurger from "../three/LazyBurger";
import { Split } from "./Story";
import { money, MENU, useCart } from "../Cart";

const SIG = MENU[1];
const BUILD = [
  ["Beef", "Two 120 g patties, chuck & brisket, ground every morning"],
  ["Cheese", "Double 18-month cheddar, melted under a dome"],
  ["Bun", "Butter brioche, toasted on the flat-top to order"],
  ["Sauce", "House sauce: smoked paprika, pickle, a secret"],
];

export default function Signature() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const { add } = useCart();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 } })
        .fromTo(".sig-frame", { clipPath: "inset(18% 22% 18% 22%)", scale: 1.25 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.45, ease: "power2.out" })
        .fromTo(".sig-title .ch", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.012, duration: 0.25, ease: "expo.out" }, 0.3)
        .fromTo(".sig-sub > *", { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.2 }, 0.5)
        .to(".sig-frame", { scale: 1.06, duration: 0.3 }, 0.7);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="signature" ref={root} className="relative h-[280vh]" aria-labelledby="sig-title">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="sig-frame absolute inset-0 will-change-transform">
          <Media name="signature" alt="The Signature Stack, cheddar melting and steam rising" fallback={<LazyBurger />} />
          {/* steam: a few soft columns drifting up over any footage */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen" aria-hidden>
            {[38, 47, 55, 62].map((l, i) => (
              <span
                key={i}
                className="absolute bottom-[38%] h-[40vh] w-[8vw] rounded-full bg-cream/10 blur-2xl"
                style={{ left: `${l}%`, animation: `steam ${7 + i}s ease-in-out ${i * 1.3}s infinite` }}
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/60" />
        </div>

        <div className="absolute inset-x-0 bottom-[8vh] z-10 px-6 text-center md:px-12">
          <p className="eyebrow mb-5">03 — The hero</p>
          <h2 id="sig-title" className="sig-title display overflow-hidden text-[clamp(2.8rem,10vw,10rem)]">
            <Split text="The signature" className="block" />
            <Split text="stack." className="molten block" />
          </h2>
          <div className="sig-sub mt-8 flex flex-col items-center gap-6">
            <p className="max-w-md text-base text-cream/70 md:text-lg">Built for the moments when ordinary just isn&apos;t enough.</p>
            <button className="cta" onClick={() => setOpen(true)}>
              Discover the signature <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="The Signature Stack"
            className="fixed inset-0 z-[85] flex items-end justify-center bg-black/80 backdrop-blur md:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            data-lenis-prevent
          >
            <motion.div
              className="w-full max-w-3xl border border-cream/10 bg-[#0d0c0b] p-8 md:p-14"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 240 }}
              onClick={(e) => e.stopPropagation()}
            >
              <p className="eyebrow">Signature · {SIG.name}</p>
              <h3 className="display mt-4 text-5xl md:text-7xl">Two patties.<br /><span className="molten">No apologies.</span></h3>
              <dl className="mt-10 grid gap-6 md:grid-cols-2">
                {BUILD.map(([k, v]) => (
                  <div key={k} className="border-t border-cream/10 pt-4">
                    <dt className="text-[11px] tracking-[0.25em] uppercase text-gold">{k}</dt>
                    <dd className="mt-2 text-sm text-cream/70">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button className="cta cta-solid" onClick={() => (add(SIG.id), setOpen(false))}>
                  Add to order — {money(SIG.price)}
                </button>
                <button className="cta" onClick={() => setOpen(false)}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
