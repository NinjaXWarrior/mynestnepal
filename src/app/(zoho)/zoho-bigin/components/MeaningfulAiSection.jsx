"use client";
import React, { useState, useEffect, useRef } from 'react';

const AI_FEATURES_DATA = [
  {
    id: 1,
    tabTitle: 'AI Agents',
    contentTitle: 'AI for Workflows',
    description: 'Deploy intelligent AI agents that proactively handle customer queries, automate follow-ups, and manage your pipeline without lifting a finger.',
    image: '/revamp/zoho/card.png'
  },
  {
    id: 2,
    tabTitle: 'MCP Connection',
    contentTitle: 'Model Context Protocol',
    description: 'Connect your business data flawlessly with advanced LLMs. Securely bridge the gap between your workspace operations and intelligent reasoning.',
    image: '/revamp/zoho/card.png'
  },
  {
    id: 3,
    tabTitle: 'Assistive AI',
    contentTitle: 'AI for Emails',
    description: 'Zia can summarize email threads, proofread your drafts, or even generate the entire email for you!',
    image: '/revamp/zoho/card.png'
  }
];

const AUTOPLAY_DURATION = 5000;

export default function MeaningfulAiSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [progress, setProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef(null);
  const progressRef = useRef(null);
  const startTimeRef = useRef(null);

  const clearTimers = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) cancelAnimationFrame(progressRef.current);
  };

  const startProgress = () => {
    clearTimers();
    setProgress(0);
    startTimeRef.current = performance.now();

    const animate = (now) => {
      const elapsed = now - startTimeRef.current;
      const pct = Math.min((elapsed / AUTOPLAY_DURATION) * 100, 100);
      setProgress(pct);

      if (pct < 100) {
        progressRef.current = requestAnimationFrame(animate);
      }
    };

    progressRef.current = requestAnimationFrame(animate);

    intervalRef.current = setTimeout(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev === AI_FEATURES_DATA.length - 1 ? 0 : prev + 1));
        setIsTransitioning(false);
      }, 300);
    }, AUTOPLAY_DURATION);
  };

  useEffect(() => {
    startProgress();
    return () => clearTimers();
  }, [activeIndex]);

  const handleTabClick = (index) => {
    if (index === activeIndex) return;
    clearTimers();
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(index);
      setIsTransitioning(false);
    }, 300);
  };

  const currentFeature = AI_FEATURES_DATA[activeIndex];

  return (
    <section className="min-h-screen bg-[#042f22] text-white py-16 px-4 flex flex-col items-center justify-center font-sans">

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4 tracking-tight flex items-center justify-center gap-2 text-white!">
          Meaningful AI. Right where you need it.
        </h2>
        <p className="text-white text-base md:text-lg leading-relaxed">
          Bigin includes a built-in intelligence layer — powered by Zia — that helps your team
          write better, catch up faster, and let the repetitive work run itself.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {AI_FEATURES_DATA.map((feature, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={feature.id}
              onClick={() => handleTabClick(index)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 border
                ${isActive
                  ? 'bg-white text-emerald-950 border-white shadow-lg'
                  : 'bg-emerald-950/40 text-emerald-200/80 border-emerald-800/50 hover:bg-emerald-900/40'
                }`}
            >
              <span className={`w-4 h-4 rounded-full  flex items-center justify-center text-[10px]
                ${isActive ? 'border-emerald-950 text-emerald-950' : 'border-emerald-500 text-emerald-500'}`}>
                {isActive ? <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M20.8322 11.5748C20.8322 6.46077 16.6864 2.31499 11.5724 2.31499C6.45828 2.31499 2.3125 6.46077 2.3125 11.5748C2.3125 16.6889 6.45828 20.8347 11.5724 20.8347C16.6864 20.8347 20.8322 16.6889 20.8322 11.5748Z" stroke="#05594C" stroke-opacity="0.18" stroke-width="1.92914"/>
  <path d="M20.8322 11.5748C20.8322 6.46077 16.6864 2.31499 11.5724 2.31499C6.45828 2.31499 2.3125 6.46077 2.3125 11.5748C2.3125 16.6889 6.45828 20.8347 11.5724 20.8347C16.6864 20.8347 20.8322 16.6889 20.8322 11.5748Z" stroke="#40AD77" stroke-width="1.92914" stroke-linecap="round"/>
</svg> : <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <rect x="0.482284" y="0.482284" width="22.1851" height="22.1851" rx="11.0925" stroke="#90F89B" stroke-width="0.964569"/>
  <rect x="6.75" y="10.8516" width="9.64569" height="1.44685" rx="0.723426" fill="#90F89B"/>
  <rect x="10.8516" y="6.75195" width="1.44685" height="9.64569" rx="0.723426" fill="#90F89B"/>
</svg>}
              </span>
              {feature.tabTitle}
            </button>
          );
        })}
      </div>

      {/* Card */}
      <div className="w-full max-w-5xl! lg:min-w-5xl bg-[#031d17] px-35! border border-emerald-900/40 rounded-3xl p-8 md:p-12 ">

        {/* Content title */}
        <div className="pb-4">
          <h3
            className={`text-xl font-medium text-white tracking-wide transition-all duration-300 ${
              isTransitioning ? 'opacity-0 translate-y-1' : 'opacity-100 translate-y-0'
            }`}
          >
            {currentFeature.contentTitle}
          </h3>
        </div>

        {/* Progress bar */}
        <div className="relative w-full h-[1px] bg-emerald-900/50 mb-6 overflow-hidden rounded-full">
          <div
            className="absolute left-0 top-0 h-full bg-emerald-400 rounded-full"
            style={{
              width: `${progress}%`,
              transition: progress === 0 ? 'none' : 'width 0.05s linear',
            }}
          />
        </div>

        {/* Description */}
        <p
          className={`text-lg md:text-xl text-white max-w-2xl mb-10 leading-relaxed min-h-[56px] transition-all duration-300 ${
            isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          {currentFeature.description}
        </p>

        {/* Image */}
        <div className="relative rounded-xl overflow-hidden bg-emerald-950/30 border border-emerald-900/30 shadow-inner">
          <img
            src={currentFeature.image}
            alt={currentFeature.contentTitle}
            className={`w-full h-auto object-cover max-h-[500px] transition-all duration-500 ${
              isTransitioning ? 'opacity-0 scale-[1.01]' : 'opacity-100 scale-100'
            }`}
          />
        </div>

      </div>
    </section>
  );
}