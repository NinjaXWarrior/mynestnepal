"use client"
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import Image from 'next/image';

export default function NordServicesSlider() {
  const [visibleCount, setVisibleCount] = useState(4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const trackRef = useRef(null);

  const features = [
    {
      "title": "NordVPN for Personal Security",
      "description": "Protect your everyday browsing with encrypted internet access, preventing hackers, trackers, and unsafe networks from accessing your data.",
      "visual": "/revamp/zoom/slide1.png"
    },
    {
      "title": "Secure Remote Work Access",
      "description": "Enable safe remote connectivity for employees working from home or different locations with secure, private internet tunnels.",
      "visual": "/revamp/zoom/slide2.png"
    },
    {
      "title": "Multi-Device Protection",
      "description": "Secure all your devices like laptops, smartphones, and tablets with a single NordVPN subscription for complete digital safety.",
      "visual": "/revamp/zoom/slide3.png"
    },
    {
      "title": "Global Server Access",
      "description": "Connect through thousands of secure servers worldwide to maintain privacy, reduce tracking, and improve browsing freedom.",
      "visual": "/revamp/zoom/slide4.png"
    },
    {
      "title": "Threat Protection",
      "description": "Block malware, phishing sites, and intrusive ads to keep your browsing experience safer and faster.",
      "visual": "/revamp/zoom/slide5.png"
    },
    {
      "title": "Business & Team Security",
      "description": "Protect company data and communication channels with encrypted connections designed for teams and small businesses.",
      "visual": "/revamp/zoom/slide6.png"
    }
  ];

  // Dynamic responsive breakpoint layout tracking
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1); // Phones
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2); // Tablets
      } else if (window.innerWidth < 1280) {
        setVisibleCount(3); // Small Laptops
      } else {
        setVisibleCount(4); // Large Desktops
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, features.length - visibleCount);

  // Safely adjust layout clamp window index rules when switching device profiles
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [visibleCount, maxIndex, currentIndex]);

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

  const barWidthPercent = (visibleCount / features.length) * 100;
  const maxTranslatePercent = 100 - barWidthPercent;
  const currentTranslation = maxIndex > 0 ? (currentIndex / maxIndex) * maxTranslatePercent : 0;

  const cardWidthPercent = 100 / visibleCount;
  const baseTranslateX = currentIndex * cardWidthPercent;
  const dragOffsetPercent = isDragging
    ? (dragDelta / (trackRef.current?.offsetWidth || 1)) * 100
    : 0;

  return (
    <section
      className="bg-white py-12 md:py-16 select-none overflow-hidden"
      tabIndex={0}
      aria-label="Cybersecurity features carousel"
    >
      <div className="container px-4 sm:px-6 mx-auto">

        {/* Heading */}
        <div className="mb-8 md:mb-12 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#131619] tracking-tight">
            Simple Cybersecurity for Your Daily Online Activities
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
                className="px-3 shrink-0 flex"
                style={{ width: `${cardWidthPercent}%` }}
              >
                <div className="bg-[#FAFAFB] border border-[#E9ECF0] rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition-all duration-300 w-full">

                  {/* Visual Wrapper */}
                  <div className="relative h-48 sm:h-56 md:h-60 w-full shrink-0 overflow-hidden">
                    <Image
                      src={item.visual}
                      alt={item.title}
                      fill
                      sizes="(max-w-640px) 100vw, (max-w-1024px) 50vw, (max-w-1280px) 33vw, 25vw"
                      className="object-cover pointer-events-none"
                      draggable={false}
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-5 bg-gradient-to-t from-[#FAFAFB] to-transparent pointer-events-none" />
                  </div>

                  {/* Text */}
                  <div className="p-5 flex flex-col flex-grow mt-2 md:mt-5">
                    <h3 className="text-lg md:text-xl font-bold text-[#2A2A2D] mb-3 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-[#4F5054] text-sm sm:text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Progress Bar + Controls */}
        <div className="mt-8 md:mt-10 flex flex-col items-center space-y-5">
          <div className="w-full h-[3px] bg-gray-200 rounded-full relative overflow-hidden">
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
          <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-5">
            <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0 text-gray-700">
              <MessageSquare className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div className="flex flex-col space-y-1">
              <h4 className="text-xl md:text-[22px] font-bold text-[#2A2A2D] tracking-tight">24/7 support</h4>
              <p className="text-[#4F5054] text-sm sm:text-base leading-relaxed max-w-5xl">
                Get help and advice from our friendly customer support team through email or live chat, or visit our Support Center.
              </p>
            </div>
          </div>
          <a
            href="tel:+977 9815111199"
            className="px-6 py-3 bg-[#E02F1F] text-white font-semibold rounded-xl text-sm md:text-base transition-all duration-200 shadow-sm whitespace-nowrap w-full sm:w-auto text-center self-start md:self-auto"
          >
            Call Now
          </a>
        </div>

      </div>
    </section>
  );
}