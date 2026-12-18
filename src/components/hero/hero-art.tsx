import { ChefAnimation } from "./chef-animation";
import { ActionLines } from "./action-lines";
import { FishAnimation } from "./fish-animation";
import { HeroCloud } from "./hero-cloud";
import { Star } from "./star";
import { STAGE_MEDIA } from "./stage-media";
import { SunAnimation } from "./sun-animation";

export function HeroArt() {
  return (
    <div className="absolute left-[53.5%] top-[59.5%] aspect-[1.216] w-[min(95.8cqw,calc(var(--stage-h)*0.4686))] -translate-x-1/2 stage:top-[5%] stage:left-[35%] stage:w-[65%] stage:translate-x-0">
      <HeroCloud />
      <div className="absolute left-[57.33%] top-[0.7%] w-[42.71%] motion-safe:[animation-delay:550ms] motion-safe:animate-hero-fish-in">
        <FishAnimation sizes={`${STAGE_MEDIA} 26vw, 38vw`} />
      </div>
      <div
        aria-hidden="true"
        className="absolute hidden left-[2%] top-[89%] h-[9%] w-[62%] bg-[radial-gradient(circle,rgb(20_20_20/0.85)_2.1px,transparent_2.6px)] bg-[length:6px_6px] motion-safe:[animation-delay:400ms] [mask-image:radial-gradient(closest-side,#000_65%,transparent)] motion-safe:animate-hero-shadow-in stage:block"
      />
      <div className="absolute left-[8.5%] top-[4%] w-[56.4%] origin-bottom motion-safe:[animation-delay:400ms] motion-safe:animate-hero-cart-in">
        <ChefAnimation alt="Cocinero de Hermanos de Leche preparando refrescos en su carrito" sizes={`${STAGE_MEDIA} 34vw, 50vw`} />
      </div>
      <div className="absolute -left-[6%] top-[4.3%] w-[25%] motion-safe:[animation-delay:250ms] motion-safe:animate-hero-sun-in stage:left-[6.59%] stage:top-[0.27%] stage:w-[21.81%]">
        <SunAnimation sizes={`${STAGE_MEDIA} 15vw, 23vw`} />
      </div>
      <div className="absolute left-[53.8%] top-[7.4%] w-[5.5%] motion-safe:[animation-delay:1000ms] motion-safe:animate-hero-star-in">
        <Star className="block w-full motion-safe:animate-hero-twinkle" />
      </div>
      <div className="absolute -left-[5%] top-[29%] w-[7.4%] motion-safe:[animation-delay:1100ms] motion-safe:animate-hero-star-in stage:left-0 stage:top-[74.7%]">
        <Star className="block w-full motion-safe:[animation-delay:-0.8s] motion-safe:animate-hero-twinkle" />
      </div>
      <div className="absolute left-[78.5%] top-[84.2%] w-[4.9%] motion-safe:[animation-delay:1200ms] motion-safe:animate-hero-star-in">
        <Star className="block w-full motion-safe:[animation-delay:-1.6s] motion-safe:animate-hero-twinkle" />
      </div>
      <div className="absolute left-[27%] -top-[4%] w-[8%] stage:hidden">
        <ActionLines d="M8 30L4 18M18 26L18 10M28 30L34 18" className="block w-full motion-safe:animate-hero-boil" />
      </div>
    </div>
  );
}
