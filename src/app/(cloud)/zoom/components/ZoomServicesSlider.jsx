"use client"
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import Image from 'next/image';

export default function CybersecurityEverydaySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const trackRef = useRef(null);
  const VISIBLE = 4;

  const features = [
    {
      title: "Stream while away",
      description: "Safely watch your favorite shows and sports events from the comfort of your home or while you're away.",
      visual: "/revamp/zoom/slide1.png"
    },
    {
      title: "Mobile app",
      description: "With one click, secure your phone with our easy-to-use mobile apps for Android and iOS devices.",
      visual: "/revamp/zoom/slide2.png"
    },
    {
      title: "Easy to use",
      description: "Designed with you in mind, NordVPN is easy to use on every device. One click – and you can browse with confidence.",
      visual: "/revamp/zoom/slide3.png"
    },
    {
      title: "Browser support",
      description: "Browse securely with lightweight proxy extensions for Chrome, Edge, and Firefox.",
      visual: "/revamp/zoom/slide4.png"
    },
    {
      title: "Threat Protection",
      description: "Block malware, trackers, and intrusive ads before they even reach your device.",
      visual: "/revamp/zoom/slide5.png"
    },
    {
      title: "Dark Web Monitor",
      description: "Get alerted if your personal information is exposed in a data breach on the dark web.",
      visual: "/revamp/zoom/slide6.png"
    },
    {
      title: "Split Tunneling",
      description: "Choose which apps use the VPN and which connect directly — full control over your traffic.",
      visual: "/revamp/zoom/slide7.png"
    }
  ];

  const maxIndex = features.length - VISIBLE;

  const prev = useCallback(() => setCurrentIndex(idx => Math.max(0, idx - 1)), []);
  const next = useCallback(() => setCurrentIndex(idx => Math.min(maxIndex, idx + 1)), [maxIndex]);

  // Keyboard arrow support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prev, next]);

  // Unified pointer helpers (mouse + touch)
  const getClientX = (e) =>
    e.touches ? e.touches[0].clientX : e.clientX;

  const handlePointerDown = (e) => {
    setIsDragging(true);
    setDragStartX(getClientX(e));
    setDragDelta(0);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const delta = getClientX(e) - dragStartX;
    setDragDelta(delta);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    const THRESHOLD = 60;
    if (dragDelta < -THRESHOLD) next();
    else if (dragDelta > THRESHOLD) prev();
    setIsDragging(false);
    setDragDelta(0);
  };

  const barWidthPercent = (VISIBLE / features.length) * 100;
  const maxTranslatePercent = 100 - barWidthPercent;
  const currentTranslation = maxIndex > 0 ? (currentIndex / maxIndex) * maxTranslatePercent : 0;

  const cardWidthPercent = 100 / VISIBLE;
  const baseTranslateX = currentIndex * cardWidthPercent;
  const dragOffsetPercent = isDragging
    ? (dragDelta / (trackRef.current?.offsetWidth || 1)) * 100
    : 0;

  return (
    <section
      className="bg-white py-16 select-none overflow-hidden"
      tabIndex={0}
      aria-label="Cybersecurity features carousel"
    >
      <div className="container mx-auto px-4">

        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#131619] tracking-tight">
            Cybersecurity for your everyday
          </h2>
        </div>

        {/* Sliding Viewport Container */}
        <div
          ref={trackRef}
          className="overflow-hidden -mx-3 px-3"
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerUp}
        >
          <div
            className="flex"
            style={{
              transform: `translateX(-${baseTranslateX - dragOffsetPercent}%)`,
              transition: isDragging ? 'none' : 'transform 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              willChange: 'transform',
            }}
          >
            {features.map((item, index) => (
              <div
                key={index}
                className="w-1/4 px-3 flex-shrink-0 flex"
              >
                <div className="bg-[#FAFAFB] border border-[#E9ECF0] rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition-all duration-300 w-full">
                  
                  {/* Visual Wrapper - Added 'relative' class for Next.js image tracking */}
                  <div className="relative min-h-60 w-full flex-shrink-0 overflow-hidden">
                    <Image
                      src={item.visual}
                      alt={item.title}
                      fill
                      sizes="(max-w-768px) 100vw, 25vw"
                      className="object-cover pointer-events-none"
                      draggable={false}
                    />
                  <div className="absolute bottom-0 left-0 right-0 h-5 bg-gradient-to-t from-[#FAFAFB] to-transparent pointer-events-none" />
                  </div>

                  {/* Text */}
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-[#2A2A2D] mb-2 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-[#4F5054] text-sm leading-5.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Progress Bar + Controls */}
        <div className="mt-10 flex flex-col items-center space-y-5">
          <div className="w-48 h-[3px] bg-gray-200 rounded-full relative overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-[#005CFF] rounded-full"
              style={{
                width: `${barWidthPercent}%`,
                transform: `translateX(${currentTranslation * (100 / barWidthPercent)}%)`,
                transition: 'transform 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              }}
            />
          </div>

          {/* Arrows */}
          <div className="flex space-x-3">
            <button
              onClick={prev}
              disabled={currentIndex === 0}
              aria-label="Previous"
              className="w-10 h-10 rounded-full bg-[#005CFF] text-white flex items-center justify-center shadow-sm hover:bg-[#004BD6] transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              disabled={currentIndex === maxIndex}
              aria-label="Next"
              className="w-10 h-10 rounded-full bg-[#005CFF] text-white flex items-center justify-center shadow-sm hover:bg-[#004BD6] transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 24/7 Support Banner */}
        <div className="mt-10 w-full bg-[#F7F7F8] border border-[#E3EDFA] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start space-x-5">
            <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0 text-gray-700">
              <MessageSquare className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div className="flex flex-col space-y-1">
              <h4 className="text-[22px] font-bold text-[#2A2A2D] tracking-tight">24/7 support</h4>
              <p className="text-[#4F5054] text-base leading-normal max-w-5xl">
                Get help and advice from our friendly customer support team through email or live chat, or visit our{' '}
                <a href="#" className="text-[#3E5FFF] font-medium underline hover:text-[#004BD6] transition-colors">
                  Support Center
                </a>.
              </p>
            </div>
          </div>
          <button className="px-6 py-3 bg-[#0B5CFF] text-white font-semibold rounded-xl text-base hover:bg-[#004BD6] transition-all duration-200 shadow-sm whitespace-nowrap self-start md:self-auto">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
}