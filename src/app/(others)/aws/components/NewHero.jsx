"use client";
import { FloatingIconsHero } from './FloatingHero';
import "./NewHero.css";
import AnimatedTextCycle from './animated-text-cycle';

const demoIcons = [
  { id: 1, icon: "/revamp/icons/cpu.png", className: 'top-[20%] left-[10%]', size: 120 },
  { id: 15, icon: "/revamp/icons/lamda.png", className: 'top-[10%] right-[25%]', size: 120 },
  { id: 4, icon: "/revamp/icons/hexagon.png", className: 'bottom-[10%] right-[10%]', size: 75 },
  
  { id: 3, icon: "/revamp/icons/db.png", className: 'top-[80%] left-[10%]', size: 120 },
  { id: 6, icon: "/revamp/icons/rocket.png", className: 'top-[10%] right-[45%]', size: 75 },
  { id: 7, icon: "/revamp/icons/docker.png", className: 'bottom-[8%] left-[40%]', size: 75 },
  
  { id: 2, icon: "/revamp/icons/cloud2.png", className: 'top-[30%] right-[8%]', size: 75 },
  { id: 5, icon: "/revamp/icons/cloud1.png", className: 'top-[5%] left-[30%]', size: 120 },
  { id: 8, icon: "/revamp/icons/plug.png", className: 'top-[50%] left-[25%]', size: 75 },
  { id: 9, icon: "/revamp/icons/bucket.png", className: 'top-[55%] right-[25%]', size: 120 },
  { id: 14, icon: "/revamp/icons/cloud3.png", className: 'bottom-[5%] right-[35%]', size: 85 },
];

export default function FloatingIconsHeroDemo() {
  return (
    <FloatingIconsHero
      title={
        <>
          Elevate your{" "}
          <AnimatedTextCycle
            words={["business", "organization", "company", "startup"]}
            interval={3000}
            className={"text-foreground font-semi-bold"}
          />{" "}
          with <br className="hidden xl:block" /> expert{" "}
          <span className="text-gradient">AWS Solutions</span>
        </>
      }
      subtitle="Tailored AWS solutions for unparalleled performance, security, and scalability your roadmap to digital transformation success."
      ctaText="Join the Revolution"
      ctaHref="#"
      icons={demoIcons}
    />
  );
}