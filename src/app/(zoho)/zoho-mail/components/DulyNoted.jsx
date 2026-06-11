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
                        <div className="lg:col-span-5 space-y-6 pt-4 lg:pt-12">
                            <div className="relative inline-block">
                                <div className="w-14 h-14 rounded-xl rotate-12 flex items-center justify-center transform hover:rotate-6 transition-transform duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="87" height="87" viewBox="0 0 87 87" fill="none" className="drop-shadow-lg drop-shadow-amber-black">
                                        <path d="M54.7557 0.000106947L-0.0117188 31.6201L31.6083 86.3876L86.3757 54.7675L54.7557 0.000106947Z" fill="#F99955" />
                                        <path d="M36.0792 62.5088C35.7298 61.9036 35.6351 61.1843 35.816 60.5093C35.9969 59.8343 36.4385 59.2587 37.0437 58.9093L48.4536 52.3218C49.0588 51.9724 49.778 51.8777 50.4531 52.0586C51.1281 52.2394 51.7036 52.6811 52.0531 53.2863C52.4025 53.8915 52.4972 54.6107 52.3163 55.2858C52.1354 55.9608 51.6938 56.5363 51.0886 56.8858L39.6787 63.4733C39.0735 63.8227 38.3542 63.9174 37.6792 63.7365C37.0042 63.5556 36.4286 63.114 36.0792 62.5088Z" fill="white" />
                                        <path d="M22.9034 39.689C22.554 39.0837 22.4593 38.3645 22.6402 37.6895C22.8211 37.0144 23.2627 36.4389 23.8679 36.0895L46.6877 22.9145C47.2929 22.5651 48.0121 22.4704 48.6872 22.6512C49.3622 22.8321 49.9377 23.2737 50.2872 23.879C50.6366 24.4842 50.7313 25.2034 50.5504 25.8784C50.3695 26.5535 49.9279 27.129 49.3227 27.4784L26.5029 40.6534C25.8977 41.0029 25.1785 41.0975 24.5034 40.9167C23.8284 40.7358 23.2529 40.2942 22.9034 39.689Z" fill="white" />
                                        <path d="M29.4894 51.0989C29.14 50.4937 29.0453 49.7744 29.2261 49.0994C29.407 48.4244 29.8486 47.8488 30.4539 47.4994L53.2736 34.3244C53.8788 33.975 54.5981 33.8803 55.2731 34.0612C55.9481 34.242 56.5237 34.6836 56.8731 35.2889C57.2225 35.8941 57.3172 36.6133 57.1363 37.2884C56.9555 37.9634 56.5138 38.5389 55.9086 38.8883L33.0889 52.0633C32.4836 52.4128 31.7644 52.5075 31.0894 52.3266C30.4143 52.1457 29.8388 51.7041 29.4894 51.0989Z" fill="white" />
                                    </svg>
                                </div>
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900">{duly_noted_content.title}</h2>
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