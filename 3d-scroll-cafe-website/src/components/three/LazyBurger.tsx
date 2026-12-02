"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { newDrive } from "./drive";
import { useLite, useWebGL } from "../SmoothScroll";
import { Glow } from "../Media";

const BurgerScene = dynamic(() => import("./BurgerScene"), { ssr: false });

/** an assembled, slowly turning burger — WebGL context exists only while near the viewport */
export default function LazyBurger() {
  const box = useRef<HTMLDivElement>(null);
  const drive = useRef({ ...newDrive(), push: 0.35 });
  const [near, setNear] = useState(false);
  const gl = useWebGL();
  const lite = useLite();

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "300px" });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="absolute inset-0">
      {gl === false ? <Glow tone="gold" /> : near && gl && <BurgerScene drive={drive} particles={lite ? 30 : 70} />}
    </div>
  );
}
