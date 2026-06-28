"use client"
import React, { useState, useEffect, useRef } from 'react';

// Embedded Services JSON Data (Exactly 9 items)
const SERVICES_DATA = [
  {
    "icon": "/revamp/microsoft-defender/service2.svg",
    "title": "Endpoint Detection & Response (EDR)",
    "description": "Real-time behavior tracking, automated alert rankings, and deep tools to find and stop hidden cyber attacks instantly."
  },
  {
    "icon": "/revamp/microsoft-defender/service11.svg",
    "title": "Automated Investigation & Remediation",
    "description": "Self-healing systems that contain and remove network threats without manual work, saving your IT team precious hours."
  },
  {
    "icon": "/revamp/microsoft-defender/service12.svg",
    "title": "Cross‑Platform Coverage",
    "description": "Protect all Windows, macOS, Linux, Android, and iOS devices from a single, unified administrative security console."
  },
  {
    "icon": "/revamp/microsoft-defender/service5.svg",
    "title": "Identity & Access Management",
    "description": "Integrate with Microsoft Entra ID to enforce smart conditional access rules and secure multi-factor authentication."
  },
  {
    "icon": "/revamp/microsoft-defender/service16.svg",
    "title": "Vulnerability Management",
    "description": "Discover, assess, and prioritize security gaps to patch critical software bugs first based on real-world threat risks."
  },
  {
    "icon": "/revamp/microsoft-defender/service1.svg",
    "title": "Threat Intelligence Integration",
    "description": "Leverages global Microsoft threat data networks to detect emerging attacks faster and improve asset detection trends."
  },
  {
    "icon": "/revamp/microsoft-defender/service13.svg",
    "title": "Cloud Security Posture Management",
    "description": "Continuously monitors active cloud workloads and system setups to find misconfigurations and reduce attack surfaces."
  },
  {
    "icon": "/revamp/microsoft-defender/service14.svg",
    "title": "Centralized Security Dashboard",
    "description": "Unified security views across all endpoints, identities, emails, and cloud applications for simple everyday control."
  },
  {
    "icon": "/revamp/microsoft-defender/service15.svg",
    "title": "Advanced Email & Phishing Protection",
    "description": "Blocks malicious incoming emails, phishing scams, and unsafe file attachments before they ever reach your daily users."
  },
];

// Isolated Service Card Component to track individual scroll entry points
function ServiceCard({ item, index, showAll }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (cardRef.current) observer.unobserve(cardRef.current);
        }
      },
      {
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15,
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Check if this card belongs to the 3rd row (index 6, 7, 8)
  const isThirdRow = index >= 6;

  return (
    <div
      ref={cardRef}
      className={`flex flex-col items-start space-y-4 transition-all duration-700 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        } ${!showAll && isThirdRow
          ? 'opacity-40 pointer-events-none'
          : 'opacity-100'
        }`}
      style={{ transitionDelay: `${(index % 3) * 100}ms` }}
    >
      {/* Icon Container */}
      <div className="w-12 h-12 bg-[#FFFFFF] rounded-xl flex items-center justify-center shadow-sm">
        {typeof item.icon === 'string' && item.icon.startsWith('/') ? (
          <img src={item.icon} alt={item.title} className="w-6 h-6 object-contain" />
        ) : (
          item.icon
        )}
      </div>

      {/* Service Title */}
      <div className="pt-1">
        <h3 className="text-lg md:text-[22px] text-[#00031F] tracking-tight font-medium">
          {item.title}
        </h3>
      </div>

      {/* Description Text Body */}
      <p className="text-[#00053D] text-[14px] md:text-base leading-relaxed font-normal max-w-sm">
        {item.description}
      </p>
    </div>
  );
}

export default function DefenderFeatures() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id='services' className="py-16 px-6 md:px-16 lg:px-24 select-none">
      <div className="container mx-auto">

        {/* Header Title Section */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-[#131619] tracking-tight">
            Why Choose Microsoft Defender?
          </h2>
        </div>

        {/* Dynamic Grid Layout Wrapper */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-14 gap-y-16 relative transition-all ${showAll
              ? 'max-h-[2200px] md:max-h-[1300px] lg:max-h-[950px]'
              : 'max-h-[1600px] md:max-h-[850px] lg:max-h-[600px] overflow-hidden'
            }`}
        >
          {SERVICES_DATA.map((item, index) => (
            <ServiceCard key={index} item={item} index={index} showAll={showAll} />
          ))}

          {/* Masking gradient layer used exclusively while structure remains truncated */}
          {!showAll && (
            <div className="absolute bottom-0 left-0 right-0 h-56 bg-linear-to-t from-[#C6EBFE] via-[#CDE1FC]/30 to-transparent pointer-events-none z-10" />
          )}
        </div>

        {/* Trigger Button Controller */}
        <div className="mt-14 flex justify-center relative z-20">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-2.5 border border-[#2A446F] text-[#2A446F] bg-transparent rounded-lg text-sm font-medium transition-all duration-100 hover:bg-[#2A446F] hover:text-white outline-none active:scale-95"
          >
            {showAll ? 'View Less' : 'View More'}
          </button>
        </div>

      </div>
    </section>
  );
}