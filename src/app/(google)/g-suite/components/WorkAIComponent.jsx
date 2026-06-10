import React from "react";
import Image from "next/image";

const cardData = [
  {
    id: 1,
    title: "Get everyday AI help",
    badge: "Gemini",
    badgeColor: "text-blue-600",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai1.webp",
    icon: (
      <svg
        className="w-3.5 h-3.5 text-blue-500"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 21a9 9 0 1 1 9-9 9 9 0 0 1-9 9m0-16.5A7.5 7.5 0 1 0 19.5 12 7.5 7.5 0 0 0 12 4.5M12 7l1.5 3.5L17 12l-3.5 1.5L12 17l-1.5-3.5L7 12l3.5-1.5z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Conquer your inbox",
    badge: "Gmail",
    badgeColor: "text-red-500",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai2.webp",
    icon: (
      <svg
        className="w-3.5 h-3.5 text-red-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <rect width="20" height="14" x="2" y="5" rx="2" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Surface insights faster",
    badge: "Looker Studio",
    badgeColor: "text-purple-600",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai3.webp", 
    icon: (
      <svg
        className="w-3.5 h-3.5 text-purple-500"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Turn meetings into action",
    badge: "Meet",
    badgeColor: "text-emerald-600",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai4.webp", 
    icon: (
      <svg
        className="w-3.5 h-3.5 text-emerald-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="m22 8-6 4 6 4V8Z" />
        <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    id: 5,
    title: "Automate everyday work",
    badge: "Studio",
    badgeColor: "text-indigo-600",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai5.webp",
    icon: (
      <svg
        className="w-3.5 h-3.5 text-indigo-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
  },
  {
    id: 6,
    title: "Go from blank page to brilliance",
    badge: "Docs",
    badgeColor: "text-blue-500",
    mediaType: "image",
    mediaUrl: "/revamp/google/ai6.webp",
    icon: (
      <svg
        className="w-3.5 h-3.5 text-blue-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    ),
  },
];

export default function WorkAIComponent() {
  return (
    <div className="w-full bg-transparent font-sans antialiased container">
      <div className="w-full mx-auto py-8 my-16">
        {/* Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
              <path
                d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                style={{ fill: "url(#gemini-spark-grad)" }}
              />
              <defs>
                <linearGradient
                  id="gemini-spark-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#4285F4" />
                  <stop offset="40%" stopColor="#9b51e0" />
                  <stop offset="70%" stopColor="#ea4335" />
                  <stop offset="100%" stopColor="#fbbc05" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-normal text-slate-800 tracking-tight">
            AI built for how you actually work
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardData.map((card) => (
            <div
              key={card.id}
              className="group relative flex flex-col justify-between bg-gradient-to-b from-[#1a4187] via-[#0d172a] to-[#030712] rounded-4xl p-4 aspect-[5/4] shadow-xl hover:shadow-2xl hover:from-[#1e4aa1] transition-all duration-300 overflow-hidden border border-white/5"
            >
              {/* Media Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-200/10 bg-slate-950">
                {card.mediaType === "video" ? (
                  <>
                    <video
                      src={card.mediaUrl}
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    {/* Play Overlay Design */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/25 transition-colors duration-300 pointer-events-none">
                      <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <svg
                          className="w-4 h-4 fill-current text-slate-800 translate-x-0.5"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </>
                ) : (
                  <Image
                    src={card.mediaUrl}
                    alt={card.title}
                    fill
                    className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                )}
              </div>

              {/* Text Container */}
              <div className="flex flex-col justify-end gap-5 pt-6 px-1">
                <h3 className="text-white font-normal text-base md:text-xl tracking-wide leading-snug">
                  {card.title}
                </h3>

                <div className="flex">
                  <span className="inline-flex items-center gap-1.5 bg-white text-slate-800 text-xs font-medium px-4 py-2 rounded-full shadow-sm">
                    {card.icon}
                    <span className="text-[14px] font-semibold text-slate-700">
                      {card.badge}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
