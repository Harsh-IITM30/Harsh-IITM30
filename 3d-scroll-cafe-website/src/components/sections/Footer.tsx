const COLS: [string, React.ReactNode][] = [
  ["Menu", <a key="m" href="#menu" className="hover:text-cream">The collection</a>],
  ["About", <a key="a" href="#making" className="hover:text-cream">How we make it</a>],
  ["Contact", <a key="c" href="mailto:hello@burgertheory.example" className="break-all hover:text-cream">hello@burgertheory.example</a>],
  ["Instagram", <a key="i" href="https://instagram.com/" target="_blank" rel="noreferrer" className="hover:text-cream">@burgertheory</a>],
];

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 px-6 pb-10 pt-20 md:px-12">
      <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-8">
        <div className="col-span-2">
          <p className="text-lg font-extrabold tracking-[-0.03em]">BURGER<span className="text-ember">/</span>THEORY</p>
          <p className="mt-3 max-w-xs text-sm text-cream/50">Crafted fresh. Stacked bold. Served hot.</p>
        </div>
        <div id="location">
          <p className="eyebrow mb-4">Location</p>
          {/* placeholder address — replace with the real café */}
          <address className="text-sm not-italic text-cream/60">
            21 Ember Lane<br />Shoreditch, London
          </address>
        </div>
        <div>
          <p className="eyebrow mb-4">Opening hours</p>
          <p className="text-sm text-cream/60">Mon–Thu 11–23<br />Fri–Sat 11–01<br />Sun 12–22</p>
        </div>
        {COLS.map(([h, v]) => (
          <div key={h} className="">
            <p className="eyebrow mb-4">{h}</p>
            <p className="text-sm text-cream/60">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-20 flex flex-col justify-between gap-3 text-[11px] tracking-[0.2em] uppercase text-cream/30 md:flex-row">
        <p>© {new Date().getFullYear()} Burger Theory</p>
        <p>Not just a burger.</p>
      </div>
    </footer>
  );
}
