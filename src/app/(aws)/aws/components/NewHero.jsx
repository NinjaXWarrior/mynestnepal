"use client";
import { FloatingIconsHero } from './FloatingHero';
import "./NewHero.css";
import AnimatedTextCycle from './animated-text-cycle';

// Send specific sizes for 'md' (tablet) and 'lg' (desktop) exactly 10px less on all!
const demoIcons = [
  { id: 1, icon: "/revamp/icons/cpu.png", className: 'top-[20%] left-[10%] hidden md:block',  size: { md: 75, lg: 100 } },
  { id: 15, icon: "/revamp/icons/lamda.png", className: 'top-[10%] right-[25%] hidden md:block', size: { md: 75, lg: 100 } },
  { id: 4, icon: "/revamp/icons/hexagon.png", className: 'bottom-[10%] right-[10%] hidden md:block', size: { md: 55, lg: 75 } },

  { id: 3, icon: "/revamp/icons/db.png", className: 'top-[80%] left-[10%] hidden md:block', size: { md: 75, lg: 100 } },
  { id: 6, icon: "/revamp/icons/rocket.png", className: 'top-[10%] right-[45%] hidden md:block', size: { md: 55, lg: 75 } },
  { id: 7, icon: "/revamp/icons/docker.png", className: 'bottom-[8%] left-[40%] hidden md:block', size: { md: 55, lg: 75 } },

  { id: 2, icon: "/revamp/icons/cloud2.png", className: 'top-[25%] right-[8%] hidden md:block', size: { md: 65, lg: 75 } },
  { id: 5, icon: "/revamp/icons/cloud1.png", className: 'top-[5%] left-[30%] hidden md:block', size: { md: 75, lg: 100 } },
  { id: 8, icon: "/revamp/icons/plug.png", className: 'top-[55%] left-[20%] hidden lg:block', size: { md: 55, lg: 75 } },
  { id: 9, icon: "/revamp/icons/bucket.png", className: 'top-[55%] right-[20%] hidden lg:block', size: { md: 75, lg: 100 } },
  { id: 14, icon: "/revamp/icons/cloud3.png", className: 'bottom-[5%] right-[35%] hidden md:block', size: { md: 65, lg: 85 } },
];

export default function FloatingIconsHeroDemo() {
  return (
    <FloatingIconsHero
      title={
        <>
          Accelerate Business{" "}
          <AnimatedTextCycle
            words={["Innovation", "Growth", "Scalability", "Optimization"]}
            interval={3000}
            className={"text-foreground font-semi-bold"}
          />{" "}
           <br className="hidden xl:block" /> {"with "}
          <span className="text-gradient">AWS Cloud Solutions</span>
        </>
      }
      subtitle="Scale your business with secure and reliable cloud solutions powered by Amazon Web Services. Nest Nepal provides managed AWS setup, migration, and 24/7 local support in Nepal."
      ctaText="Join the Revolution"
      ctaHref="#"
      icons={demoIcons}
    />
  );
}