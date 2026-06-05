"use client";
import * as React from 'react';
import { FloatingIconsHero } from './FloatingHero';
import "./NewHero.css";
import AnimatedTextCycle from './animated-text-cycle';

// Define the icons with their unique positions for the demo.
const demoIcons = [
  // Total 16 unique icons
  { id: 1, icon: "/revamp/icons/word.png", className: 'top-[10%] left-[10%]' },
  { id: 2, icon: "/revamp/icons/defender.png", className: 'top-[20%] right-[8%]' },
  { id: 3, icon: "/revamp/icons/calendar.png", className: 'top-[80%] left-[10%]' },
  { id: 4, icon: "/revamp/icons/paint.png", className: 'bottom-[10%] right-[10%]' },
  { id: 5, icon: "/revamp/icons/paint.png", className: 'top-[5%] left-[30%]' },
  { id: 6, icon: "/revamp/icons/calendar.png", className: 'top-[5%] right-[30%]' },
  { id: 7, icon: "/revamp/icons/excel.png", className: 'bottom-[8%] left-[25%]' },
  { id: 8, icon: "/revamp/icons/contact.png", className: 'top-[40%] left-[15%]' },
  { id: 9, icon: "/revamp/icons/camera.png", className: 'top-[75%] right-[25%]' },
  // { id: 10, icon: "/revamp/icons/word.png", className: 'top-[90%] left-[70%]' },
  { id: 11, icon: "/revamp/icons/excel.png", className: 'top-[50%] right-[5%]' },
  // { id: 12, icon: "/revamp/icons/notebook.png", className: 'top-[55%] left-[5%]' },
  // { id: 13, icon: "/revamp/icons/defender.png", className: 'top-[5%] left-[55%]' },
  { id: 14, icon: "/revamp/icons/notebook.png", className: 'bottom-[5%] right-[45%]' },
  { id: 15, icon: "/revamp/icons/contact.png", className: 'top-[25%] right-[20%]' },
  // { id: 16, icon: "/revamp/icons/paint.png", className: 'top-[60%] left-[30%]' },
];

export default function FloatingIconsHeroDemo() {
  return (
    <FloatingIconsHero
      title={<>Elevate your <AnimatedTextCycle 
                words={[
                    "business",
                    "team",
                    "workflow",
                    "producti",
                    "projects",
                    "analytics",
                    "dashboard",
                    "platform"
                ]}
                interval={3000}
                className={"text-foreground font-semi-bold"} 
            /> with expert ``
      <span className="text-gradient">Office LTSC 2024</span></>}
      subtitle="Explore a universe of possibilities with our platform, connecting you to the tools and technologies that shape the future."
      ctaText="Join the Revolution"
      ctaHref="#"
      icons={demoIcons}
    />
  );
}
