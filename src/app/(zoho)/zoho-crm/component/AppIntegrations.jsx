"use client";

import HoverButton from "@/components/ui/HoverButton";
import Image from "next/image";

const slotImages = [
    { src: "/revamp/zoho-crm/slot.webp", alt: "Integration App 1" },
    { src: "/revamp/zoho-crm/slot1.webp", alt: "Integration App 2" },
    { src: "/revamp/zoho-crm/slot2.webp", alt: "Integration App 3" },
];

function ScrollingColumn({ images, duration = 18, offsetTop = 0 }) {
    const doubled = [...images, ...images, ...images, ...images];

    return (
        <div
            className="relative overflow-hidden flex-1"
            style={{ height: "420px" }}
        >
            {/* Top fade mask */}
            <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#FDE9C9] to-transparent z-10 pointer-events-none" />
            {/* Bottom fade mask */}
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#FDE9C9] to-transparent z-10 pointer-events-none" />

            <div
                className="flex flex-col gap-3 will-change-transform animate-scroll-col"
                style={{
                    animationDuration: `${duration}s`,
                    marginTop: `${offsetTop}px`,
                }}
            >
                {doubled.map((img, idx) => (
                    <div
                        key={idx}
                        className="rounded-2xl overflow-hidden shadow-lg flex-shrink-0 w-full bg-white border border-white/80"
                    >
                        <Image
                            src={img.src}
                            alt={img.alt}
                            width={260}
                            height={200}
                            className="w-full h-auto object-cover"
                            unoptimized
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function AppIntegrations() {
    return (
        <>
            <style>{`
        @keyframes scroll-col {
          0%   { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .animate-scroll-col {
          animation: scroll-col linear infinite;
        }
        .animate-scroll-col:hover {
          animation-play-state: paused;
        }
      `}</style>

            <section className="w-full bg-[#FDE9C9]">
                <div className="mx-auto container py-16 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        {/* LEFT: Three animated scrolling image columns */}
                        <div className="flex gap-3 overflow-hidden" style={{ height: "420px" }}>
                            <ScrollingColumn images={slotImages} duration={20} offsetTop={0} />
                        </div>

                        {/* RIGHT: Copy block */}
                        <div className="flex flex-col items-start gap-6 lg:pl-4">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#202020] leading-tight tracking-tight max-w-md">
                                1,100+ Ready-to-Use App Integrations
                            </h2>
                            <p className="text-sm sm:text-lg text-[#311F10] leading-relaxed max-w-md">
                               Extend your CRM functionalities by connecting tools for marketing, sales, accounting, and communication. Just click to sync your accounts and manage your workflow smoothly without writing any code.
                            </p>
                            <HoverButton className="bg-[#0067FF] hover:bg-[#0067FF] text-white">
                                Get Started
                            </HoverButton>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}