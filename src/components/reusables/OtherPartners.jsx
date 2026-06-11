'use client';

import React, { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const partnersLogos = [
    { id: 1, name: "Microsoft Partners", logoSrc: "/revamp/partners/microsoft-partner.svg", altText: "Microsoft Partner Logo", link: "/microsoft-partner-in-nepal" },
    { id: 2, name: "Zoho Partners", logoSrc: "/revamp/partners/zoho-partner.svg", altText: "Zoho Partner Logo", link: "/zoho-partner-in-nepal" },
    { id: 3, name: "Nord VPN Partners", logoSrc: "/revamp/partners/nord-vpn-partner.svg", altText: "Nord VPN Partners", link: "/nord-vpn-partner-in-nepal" },
    { id: 4, name: "Google Partner", logoSrc: "/revamp/partners/google-cloud-partner.svg", altText: "Google Cloud Partner", link: "/google-partner-in-nepal" },
    { id: 5, name: "Zoom Partner", logoSrc: "/revamp/partners/zoom-partner.svg", altText: "Zoom Partner", link: "/zoom-partner-in-nepal" },
    { id: 6, name: "AWS Partner", logoSrc: "/revamp/partners/aws-partner.svg", altText: "AWS Partner", link: "/aws-partner-in-nepal" }
]

// Tripled array ensures seamless cloning coverage for infinite scroll wrapping
const tripledLogos = [...partnersLogos, ...partnersLogos, ...partnersLogos]

export default function OtherPartners() {
    const scrollContainerRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);
    const timeoutRef = useRef(null);

    // Initial positioning: Start at index 0 of the track
    useEffect(() => {
        const container = scrollContainerRef.current;
        if (container) {
            container.scrollLeft = 0;
        }
    }, []);

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        let animationFrameId;
        const speed = 2; // Snappy marquee movement speed

        const scroll = () => {
            if (!isPaused && container) {
                // Moving right-to-left
                container.scrollLeft += speed;

                const oneThird = container.scrollWidth / 3;

                // FIX: Instead of waiting until the absolute end (oneThird * 2),
                // we snap back by exactly one full segment width the frame it passes the first section.
                // This creates a flawless, mathematically bulletproof loop that never ends.
                if (container.scrollLeft >= oneThird) {
                    container.scrollLeft -= oneThird;
                }
            }
            animationFrameId = requestAnimationFrame(scroll);
        };

        animationFrameId = requestAnimationFrame(scroll);
        return () => cancelAnimationFrame(animationFrameId);
    }, [isPaused]);

    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsPaused(true);
    };

    const handleMouseLeave = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(() => {
            setIsPaused(false);
        }, 100); // 500ms delay recovery
    };

    return (
        <section className='pb-16 w-full overflow-hidden'>
            <h2 className='text-center mb-10'>
                Checkout Our Other Partners
            </h2>

            {/* Fade overlay masks for screen edges */}
            <div className="relative w-full overflow-hidden">
                <div
                    ref={scrollContainerRef}
                    className="flex gap-6 overflow-x-hidden whitespace-nowrap py-4 px-4 scrollbar-hide select-none"
                >
                    {tripledLogos.map((partner, index) => (
                        <Link
                            key={`${partner.id}-${index}`}
                            href={partner.link}
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                            className='relative flex flex-shrink-0 items-center justify-center bg-[#f8f9fa] rounded-xl p-6 border border-slate-100 transition-all duration-300 w-[280px] py-12 group hover:shadow-md hover:border-slate-200'
                        >
                            <ArrowUpRight className='absolute top-3 right-3 text-slate-600 group-hover:text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 w-5 h-5' />

                            <div className='relative w-full h-14 p-2'>
                                <Image
                                    src={partner.logoSrc}
                                    alt={partner.altText}
                                    fill
                                    className="object-contain"
                                    sizes="232px"
                                    draggable={false}
                                />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}