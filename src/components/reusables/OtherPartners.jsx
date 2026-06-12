'use client';

import React, { useEffect, useCallback } from 'react'
import React, { useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'
import AutoScroll from 'embla-carousel-auto-scroll'
import useEmblaCarousel from 'embla-carousel-react'
import AutoScroll from 'embla-carousel-auto-scroll'

const partnersLogos = [
    { id: 1, name: "Microsoft Partners", logoSrc: "/revamp/partners/microsoft-partner.svg", altText: "Microsoft Partner Logo", link: "/microsoft-partner-in-nepal" },
    { id: 2, name: "Zoho Partners", logoSrc: "/revamp/partners/zoho-partner.svg", altText: "Zoho Partner Logo", link: "/zoho-partner-in-nepal" },
    { id: 3, name: "Nord VPN Partners", logoSrc: "/revamp/partners/nord-vpn-partner.svg", altText: "Nord VPN Partners", link: "/nord-vpn-partner-in-nepal" },
    { id: 4, name: "Google Partner", logoSrc: "/revamp/partners/google-cloud-partner.svg", altText: "Google Cloud Partner", link: "/google-partner-in-nepal" },
    { id: 5, name: "Zoom Partner", logoSrc: "/revamp/partners/zoom-partner.svg", altText: "Zoom Partner", link: "/zoom-partner-in-nepal" },
    { id: 6, name: "AWS Partner", logoSrc: "/revamp/partners/aws-partner.svg", altText: "AWS Partner", link: "/aws-partner-in-nepal" }
]

const tripledLogos = [...partnersLogos, ...partnersLogos, ...partnersLogos]

export default function OtherPartners() {
    const [emblaRef, emblaApi] = useEmblaCarousel(
        {
            loop: true,
            align: 'start',
            dragFree: true
        },
        [
            AutoScroll({
                speed: 2,
                stopOnInteraction: true,   // allows drag to take control
                stopOnMouseEnter: false,   // we handle this manually
                startDelay: 0
            })
        ]
    );

    const getAutoScroll = useCallback(() => {
        return emblaApi?.plugins()?.autoScroll;
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;

        // Resume auto-scroll after user finishes dragging
        const onPointerUp = () => {
            getAutoScroll()?.play();
        };

        emblaApi.on('pointerUp', onPointerUp);

        return () => {
            emblaApi.off('pointerUp', onPointerUp);
        if (!emblaApi) return;

        // Resume auto-scroll after user finishes dragging
        const onPointerUp = () => {
            getAutoScroll()?.play();
        };

        emblaApi.on('pointerUp', onPointerUp);

        return () => {
            emblaApi.off('pointerUp', onPointerUp);
        };
    }, [emblaApi, getAutoScroll]);
    }, [emblaApi, getAutoScroll]);

    const handleMouseEnter = () => getAutoScroll()?.stop();
    const handleMouseLeave = () => getAutoScroll()?.play();
    const handleMouseEnter = () => getAutoScroll()?.stop();
    const handleMouseLeave = () => getAutoScroll()?.play();

    return (
        <section className='pb-16 w-full overflow-hidden px-4 md:px-0'>
            <h2 className='text-center mb-10 text-2xl md:text-3xl font-bold text-slate-800'>
        <section className='pb-16 w-full overflow-hidden px-4 md:px-0'>
            <h2 className='text-center mb-10 text-2xl md:text-3xl font-bold text-slate-800'>
                Checkout Our Other Partners
            </h2>

            {/* 1. MOBILE LAYOUT */}
            <div className="grid grid-cols-2 gap-6 md:hidden max-w-md mx-auto">
                {partnersLogos.map((partner) => (
                    <Link
                        key={`mobile-${partner.id}`}
                        href={partner.link}
                        className='relative flex flex-col items-center justify-center bg-[#F7F7F7] rounded-md  border border-slate-100 px-3 py-5 transition-all duration-300 active:scale-95'
                    >
                        <div className='relative w-full min-h-10 p-1'>
                            <Image
                                src={partner.logoSrc}
                                alt={partner.altText}
                                fill
                                className="object-contain"
                                sizes="(max-width: 768px) 150px"
                                draggable={false}
                            />
                        </div>
                    </Link>
                ))}
            </div>

            {/* 2. DESKTOP LAYOUT */}
            <div className="hidden md:block relative w-full overflow-hidden select-none">
                <div
                    ref={emblaRef}
                    className="overflow-hidden cursor-grab active:cursor-grabbing py-4"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    <div className="flex gap-6 pl-6">
                        {tripledLogos.map((partner, index) => (
                            <div
                                key={`desktop-${partner.id}-${index}`}
                                className="flex-shrink-0 w-[280px]"
                            >
                                <Link
                                    href={partner.link}
                                    className='relative flex items-center justify-center bg-[#F7F7F7] rounded-xl p-6 border border-slate-100 py-12 group hover:shadow-md hover:border-slate-200 block w-full'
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
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}