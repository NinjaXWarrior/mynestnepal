import Component from "@/components/ui/text-marquee";
import React from "react";

const marqueeItems = [
  "Authorized Google Partner",
  "Modern Workspace Solutions",
  "Google Technology Partner",
  "Nepal Business Solutions",
  "Authorized Google Partner",
  "Modern Workspace Solutions",
  "Google Technology Partner",
  "Nepal Business Solutions"
];

export default function GoogleMarquee() {
  return (
    <div className="h-12.5 grid place-content-center bg-[#0067FF]">
      <Component
        delay={300}
        baseVelocity={-1}

        className="font-bold tracking-[-0.07em] text-nowrap flex gap-8 text-white items-center leading-[90%]"
      >
        {marqueeItems.map((item, index) => (
          <React.Fragment key={`${item}-${index}`}>
            <Sparkle />
            <span>{item}</span>
          </React.Fragment>
        ))}
      </Component>
    </div>
  );
}

const Sparkle = () => (
  <svg
    className="shrink-0"
    width="20"
    height="21"
    viewBox="0 0 20 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M18.8941 9.8531C18.2805 9.74099 17.686 9.58824 17.1271 9.3991C13.0304 8.01269 10.7146 4.64434 9.95267 0.308116C9.88033 -0.102678 9.29149 -0.102733 9.21914 0.308116C8.33361 5.34679 5.3864 8.91004 0.303132 9.85951C-0.101136 9.93499 -0.101026 10.5213 0.303354 10.5966C5.3397 11.5341 8.33848 15.0906 9.22097 20.089C9.27653 20.404 9.60696 20.4056 9.58812 20.3983C9.76877 20.398 9.92332 20.2673 9.9545 20.0883C10.4038 17.5106 11.6652 14.0086 15.1237 11.964C16.2285 11.3114 17.4974 10.8494 18.8949 10.5906C19.0718 10.5578 19.2002 10.4025 19.2 10.2215C19.1998 10.0405 19.071 9.88543 18.8941 9.8531Z"
      fill="#ECF7FF"
    />
  </svg>
);
