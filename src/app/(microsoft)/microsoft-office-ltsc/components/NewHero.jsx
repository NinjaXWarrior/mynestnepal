"use client";
import { FloatingIconsHero } from './FloatingHero';
import "./NewHero.css";
import AnimatedTextCycle from './animated-text-cycle';

const demoIcons = [
  { id: 1, icon: "/revamp/icons/word.png", className: 'top-[10%] left-[10%] hidden md:block' },
  { id: 2, icon: "/revamp/icons/defender.png", className: 'top-[20%] right-[8%] hidden md:block' },
  { id: 3, icon: "/revamp/icons/calendar.png", className: 'top-[80%] left-[10%] hidden md:block' },
  { id: 4, icon: "/revamp/icons/paint.png", className: 'bottom-[10%] right-[10%] hidden md:block' },
  { id: 5, icon: "/revamp/icons/paint.png", className: 'top-[5%] left-[30%] hidden md:block' },
  { id: 6, icon: "/revamp/icons/calendar.png", className: 'top-[5%] right-[30%] hidden md:block' },
  { id: 7, icon: "/revamp/icons/excel.png", className: 'bottom-[8%] left-[25%] hidden md:block' },
  { id: 8, icon: "/revamp/icons/contact.png", className: 'top-[50%] left-[10%] hidden lg:block' },
  { id: 9, icon: "/revamp/icons/camera.png", className: 'top-[75%] right-[25%] hidden md:block' },
  { id: 11, icon: "/revamp/icons/excel.png", className: 'top-[50%] right-[5%] hidden lg:block' },
  { id: 14, icon: "/revamp/icons/notebook.png", className: 'bottom-[5%] lg:bottom-[1%] right-[45%] hidden md:block' },
  { id: 15, icon: "/revamp/icons/contact.png", className: 'top-[18%] right-[20%] hidden md:block' },
];

export default function FloatingIconsHeroDemo() {
  return (
    <FloatingIconsHero
      title={<> Transform Workplace <AnimatedTextCycle
        words={[
          "Productivity",
          "Operations",
          "Efficiency",
          "Performance",

        ]}
        interval={3000}
        className={"text-foreground font-semi-bold"}
      /> <br className="hidden xl:block" /> with <span className="text-gradient">Office LTSC 2024</span> </>}
      subtitle="Get lifetime access to essential productivity tools for your business, with reliable performance and 24/7 local expert support."
      ctaText="Join the Revolution"
      ctaHref="#"
      icons={demoIcons}
    />
  );
}
