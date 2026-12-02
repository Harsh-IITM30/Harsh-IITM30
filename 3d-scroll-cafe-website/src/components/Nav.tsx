"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToId } from "./SmoothScroll";
import { useCart } from "./Cart";

const LINKS = [
  ["making", "The Making"],
  ["signature", "Signature"],
  ["kitchen", "Kitchen"],
  ["menu", "Menu"],
  ["visit", "Visit"],
] as const;

export default function Nav() {
  const { count, open } = useCart();
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => setSolid(scrollY > 80);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  const go = (id: string) => {
    setMenu(false);
    scrollToId(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? "bg-ink/70 backdrop-blur-xl" : ""}`}
      >
        <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6 md:px-10" aria-label="Main">
          <button onClick={() => go("top")} className="text-[13px] font-extrabold tracking-[-0.02em]" aria-label="Burger Theory — back to top">
            BURGER<span className="text-ember">/</span>THEORY
          </button>
          <ul className="hidden gap-9 text-[11px] font-medium tracking-[0.22em] uppercase text-cream/60 lg:flex">
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => (e.preventDefault(), go(id))} className="transition-colors hover:text-cream">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-5">
            <button onClick={open} className="text-[11px] font-bold tracking-[0.22em] uppercase">
              Order <span className="ml-1 inline-block min-w-5 bg-ember px-1.5 py-0.5 text-center text-ink tabular-nums">{count}</span>
            </button>
            <button onClick={() => setMenu((m) => !m)} className="text-[11px] tracking-[0.22em] uppercase lg:hidden" aria-expanded={menu} aria-controls="mobile-nav">
              {menu ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-nav"
            className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-ink px-8"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {LINKS.map(([id, label], i) => (
              <motion.a
                key={id}
                href={`#${id}`}
                onClick={(e) => (e.preventDefault(), go(id))}
                className="display text-5xl"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.06 }}
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
