// Scroll reveals, staggered groups, nav state, mobile menu. Shared by every page.
document.querySelectorAll("[data-stagger]").forEach((g) =>
  g.querySelectorAll("[data-reveal]").forEach((el, i) => (el.style.transitionDelay = `${i * 120}ms`))
);
const io = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
  { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
);
document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
// fallback: IO can skip instant jumps / background tabs
const revealNow = () => document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => {
  const r = el.getBoundingClientRect();
  if (r.top < innerHeight * 0.92 && r.bottom > 0) el.classList.add("in");
});
addEventListener("scroll", revealNow, { passive: true });
addEventListener("load", revealNow);

const nav = document.getElementById("brandnav");
const track = document.getElementById("track");
if (track) {
  // home page: nav appears once the film is over
  const onScroll = () => nav.classList.toggle("on", scrollY > (track.offsetHeight - innerHeight) * 0.97);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
} else {
  nav.classList.add("on");
}
const btn = nav.querySelector(".menu-btn");
btn?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
  btn.textContent = open ? "Close" : "Menu";
});

const form = document.querySelector("form.reserve");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("note").textContent = "This is a concept site, so no booking was made.";
});
