'use client';

import { useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import data from '@/data/zoho-mail.json';

const Video = ({ src, alt, className }) => (
    <video
        src={src}
        aria-label={alt}
        autoPlay
        loop
        muted
        playsInline
        className={className}
    />
);

const ChevronRight = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6" />
    </svg>
);

const ChevronLeft = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6" />
    </svg>
);

export default function DulyNoted() {
    const { duly_noted_content, duly_noted_content2, duly_noted_content3 } = data;

    const trackRef = useRef(null);
    const [current, setCurrent] = useState(0);
    const total = 3;

    const goTo = useCallback((index) => {
        const clamped = Math.max(0, Math.min(total - 1, index));
        setCurrent(clamped);
        if (trackRef.current) {
            const slideWidth = trackRef.current.offsetWidth;
            trackRef.current.scrollTo({ left: clamped * slideWidth, behavior: 'smooth' });
        }
    }, []);

    return (
        <div className="relative w-full overflow-hidden">

            {/* ── Carousel Track ── */}
            <div
                ref={trackRef}
                className="flex overflow-x-hidden snap-x snap-mandatory scroll-smooth w-full"
                style={{ scrollSnapType: 'x mandatory' }}
            >

                {/* ── SLIDE 1 ── */}
                <section
                    className="relative bg-gradient-to-br from-amber-50/40 via-white to-purple-50/40 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 overflow-hidden flex-shrink-0 w-full snap-start"
                >
                    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-10 -right-20 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

                    <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start relative z-10">
                        <div className="lg:col-span-5 relative pt-10! space-y-6  lg:pt-12">
                            <div className=" size-36 -top-16 absolute inline-block">
                                <Image
                                src={"/revamp/zoho-mail/note.png"}
                                height={140}
                                width={150}
                                alt='duly note'
                                />
                            </div>
                            <h2 className="text-3xl font-bold relative z-20 text-gray-900">{duly_noted_content.title}</h2>
                            <div className="space-y-4 lg:pl-6 max-w-md text-lg leading-relaxed font-normal text-gray-700">
                                {duly_noted_content.descriptions.map((text, index) => (
                                    <p key={index}>{text}</p>
                                ))}
                            </div>
                        </div>
                        <div className="lg:col-span-7 aspect-square relative w-full rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
                            <Image
                                src={duly_noted_content.assets.mainGif.src}
                                alt={duly_noted_content.assets.mainGif.alt}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </section>

                {/* ── SLIDE 2 ── */}
                <section
                    className="relative bg-gradient-to-br from-amber-50/40 via-white to-purple-50/40 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 overflow-hidden flex-shrink-0 w-full snap-start"
                >
                    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-10 -right-20 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

                    <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start relative z-10">
                        <div className="lg:col-span-5 space-y-6 pt-4 lg:pt-12">
                            <h2 className="text-3xl font-bold text-gray-900">{duly_noted_content2.title}</h2>
                            <div className="space-y-4 lg:pl-6 max-w-md text-lg leading-relaxed font-normal text-gray-700">
                                {duly_noted_content2.descriptions.map((text, index) => (
                                    <p key={index}>{text}</p>
                                ))}
                            </div>
                        </div>
                        <div className="lg:col-span-7 aspect-square relative w-full overflow-hidden">
                            <Image
                                src={duly_noted_content2.assets.mainGif.src}
                                alt={duly_noted_content2.assets.mainGif.alt}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </section>

                {/* ── SLIDE 3 ── */}
                <section
                    className="relative bg-gradient-to-br from-amber-50/40 via-white to-purple-50/40 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 overflow-hidden flex-shrink-0 w-full snap-start"
                >
                    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-10 -right-20 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

                    <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center relative z-10">
                        <div className="lg:col-span-5 aspect-square relative max-w-140">
                            <Video
                                src={duly_noted_content3.assets.mainGif.src}
                                alt={duly_noted_content3.assets.mainGif.alt}
                                className="object-cover"
                            />
                        </div>
                        <div className="lg:col-span-7 flex flex-col items-start relative z-10">
                            <div className="relative w-32 h-32 overflow-visible pointer-events-none z-20">
                                <div className="absolute w-28 h-28 rotate-12 transform hover:rotate-6 transition-transform duration-300">
                                    <div className="w-full h-full filter drop-shadow-[0px_12px_10px_rgba(0,0,0,0.30)]">
                                        <Image
                                            src="/revamp/zoho-mail/tick2.png"
                                            alt="tick"
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                </div>
                                <div className="absolute -bottom-2 inset-x-0 h-12 bg-gradient-to-b from-white via-white to-transparent z-30 pointer-events-none" />
                            </div>
                            <h2 className="text-3xl -mt-4 font-bold text-gray-900 tracking-tight mb-4 z-40">
                                {duly_noted_content3.title}
                            </h2>
                            <div className="space-y-4 max-w-md text-lg leading-relaxed font-normal text-gray-700 z-20">
                                {duly_noted_content3.descriptions.map((text, index) => (
                                    <p key={index}>{text}</p>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

            </div>

            {/* ── Left Arrow ── */}
            {current > 0 && (
                <button
                    onClick={() => goTo(current - 1)}
                    aria-label="Previous slide"
                    className="absolute left-6 top-1/2 -translate-y-1/2 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-white/90 shadow-lg border border-gray-200 text-gray-700 hover:bg-white hover:scale-105 active:scale-95 transition-all duration-200"
                >
                    <ChevronLeft />
                </button>
            )}

            {/* ── Right Arrow ── */}
            {current < total - 1 && (
                <button
                    onClick={() => goTo(current + 1)}
                    aria-label="Next slide"
                    className="absolute right-6 top-1/2 -translate-y-1/2 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-white/90 shadow-lg border border-gray-200 text-gray-700 hover:bg-white hover:scale-105 active:scale-95 transition-all duration-200"
                >
                    <ChevronRight />
                </button>
            )}

            {/* ── Dot Indicators ── */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-50 flex gap-2">
                {Array.from({ length: total }).map((_, i) => (
                    <button
                        key={i}
                        onClick={() => goTo(i)}
                        aria-label={`Go to slide ${i + 1}`}
                        className={`w-2 h-2 rounded-full transition-all duration-200 ${
                            i === current ? 'bg-amber-500 w-5' : 'bg-gray-300 hover:bg-gray-400'
                        }`}
                    />
                ))}
            </div>

        </div>
    );
}