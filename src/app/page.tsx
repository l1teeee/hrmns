import { Faces } from "@/components/faces/faces";
import { Footer } from "@/components/footer/footer";
import { Hero } from "@/components/hero/hero";
import { Local } from "@/components/local/local";
import { Menu } from "@/components/menu/menu";
import { HorizontalPan } from "@/components/motion/horizontal-pan";
import { Sheet } from "@/components/motion/sheet";
import { WaveWipe } from "@/components/motion/wave-wipe";
import { SiteMenu } from "@/components/site-menu/site-menu";
import { Story } from "@/components/story/story";

export default function Home() {
  return (
    <>
      <SiteMenu />
      <main>
        <Sheet>
          <Hero />
        </Sheet>
        <WaveWipe />
        <HorizontalPan>
          <Story />
          <Menu />
        </HorizontalPan>
        <Local />
        <Faces />
      </main>
      <Footer />
    </>
  );
}
