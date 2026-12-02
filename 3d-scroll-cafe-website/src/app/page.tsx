import SmoothScroll from "@/components/SmoothScroll";
import { CartProvider } from "@/components/Cart";
import Nav from "@/components/Nav";
import Story from "@/components/sections/Story";
import Signature from "@/components/sections/Signature";
import Sizzle from "@/components/sections/Sizzle";
import Menu from "@/components/sections/Menu";
import Experience from "@/components/sections/Experience";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <CartProvider>
      <SmoothScroll>
        <Nav />
        <main>
          <Story />
          <Signature />
          <Sizzle />
          <Menu />
          <Experience />
          <FinalCta />
        </main>
        <Footer />
      </SmoothScroll>
    </CartProvider>
  );
}
