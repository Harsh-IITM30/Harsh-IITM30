"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export type Burger = { id: string; name: string; desc: string; price: number; tag: string };

export const MENU: Burger[] = [
  { id: "classic", name: "The Classic", desc: "Single smashed patty, aged cheddar, lettuce, tomato, house sauce.", price: 11.5, tag: "The original theory" },
  { id: "double", name: "The Double Trouble", desc: "Two patties, two cheddars, zero restraint.", price: 15.5, tag: "Signature stack" },
  { id: "firestack", name: "The Firestack", desc: "Pepper jack, charred jalapeño, our fiery ember sauce.", price: 14.5, tag: "Heat level 4/5" },
  { id: "crunch", name: "The Crunch Master", desc: "Buttermilk fried chicken, pickles, cold slaw, crunch for days.", price: 13.5, tag: "Crispy chicken" },
  { id: "smokehouse", name: "The Smoke House", desc: "Hickory bacon, smoked cheddar, onion jam, dark BBQ house sauce.", price: 15, tag: "Slow smoked" },
];

export const money = (n: number) => `$${n.toFixed(2)}`;

type Ctx = { lines: Record<string, number>; add: (id: string) => void; set: (id: string, q: number) => void; open: () => void; count: number };
const CartCtx = createContext<Ctx | null>(null);
export const useCart = () => useContext(CartCtx)!;

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Record<string, number>>({});
  const [isOpen, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const add = useCallback((id: string) => {
    setLines((l) => ({ ...l, [id]: (l[id] || 0) + 1 }));
    setToast(MENU.find((m) => m.id === id)?.name ?? null);
  }, []);
  const set = useCallback((id: string, q: number) => {
    setLines((l) => {
      const n = { ...l };
      if (q <= 0) delete n[id];
      else n[id] = q;
      return n;
    });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const count = Object.values(lines).reduce((a, b) => a + b, 0);
  const total = Object.entries(lines).reduce((s, [id, q]) => s + (MENU.find((m) => m.id === id)?.price ?? 0) * q, 0);

  return (
    <CartCtx.Provider value={{ lines, add, set, open: () => setOpen(true), count }}>
      {children}

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 border border-cream/15 bg-ink/90 px-6 py-4 text-xs tracking-[0.2em] uppercase backdrop-blur"
          >
            <span className="text-gold">Added</span> — {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside
              aria-label="Your order"
              className="fixed right-0 top-0 z-[90] flex h-full w-full max-w-md flex-col border-l border-cream/10 bg-[#0d0c0b] p-8"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 260 }}
              data-lenis-prevent
            >
              <div className="flex items-center justify-between">
                <p className="eyebrow">Your order</p>
                <button onClick={() => setOpen(false)} className="text-xs tracking-[0.2em] uppercase text-cream/60 hover:text-cream">Close</button>
              </div>
              <div className="mt-10 flex-1 space-y-6 overflow-auto">
                {count === 0 && <p className="display text-4xl text-cream/30">Nothing<br />yet.</p>}
                {Object.entries(lines).map(([id, q]) => {
                  const m = MENU.find((x) => x.id === id)!;
                  return (
                    <div key={id} className="flex items-center justify-between border-b border-cream/10 pb-6">
                      <div>
                        <p className="font-bold uppercase tracking-tight">{m.name}</p>
                        <p className="text-sm text-cream/50">{money(m.price)}</p>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <button aria-label={`Remove one ${m.name}`} onClick={() => set(id, q - 1)} className="h-8 w-8 border border-cream/20 hover:border-cream">−</button>
                        <span className="w-4 text-center tabular-nums">{q}</span>
                        <button aria-label={`Add one ${m.name}`} onClick={() => set(id, q + 1)} className="h-8 w-8 border border-cream/20 hover:border-cream">+</button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="border-t border-cream/10 pt-6">
                <div className="mb-6 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="tabular-nums">{money(total)}</span>
                </div>
                {/* shortcut: no payment backend; wire to a real checkout (Stripe/Square) before launch */}
                <a href="tel:+10000000000" className={`cta cta-solid w-full justify-center ${count ? "" : "pointer-events-none opacity-40"}`}>
                  Call to order
                </a>
                <p className="mt-3 text-center text-[11px] text-cream/40">Online checkout opens soon. Pick-up in 12 minutes.</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </CartCtx.Provider>
  );
}
