import React from 'react';
import Image from 'next/image';
import Link from 'next/link';


const hostingData = [
    {
        title: 'Cloud Hosting',
        description: 'Build and grow your site with our fast & reliable hosting.',
        buttonText: 'VIEW PLANS',
        imageSrc: '/revamp/home/cloudhosting.png', // Replace with your actual asset paths
        altText: 'Cloud hosting dashboard preview',
    },
    {
        title: 'Ecommerce Hosting',
        description: 'Build your online store easily and start selling within hours.',
        buttonText: 'TRY FREE',
        imageSrc: '/revamp/home/ecommercehosting.png',
        altText: 'Ecommerce store product layout preview',
    },
    {
        title: 'Wordpress Hosting',
        description: 'Build your online store easily and start selling within hours.',
        buttonText: 'TRY FREE',
        imageSrc: '/revamp/home/wordpresshosting.png',
        altText: 'WordPress admin dashboard preview',
    },
    {
        title: 'Reseller Hosting',
        description: 'Build your online store easily and start selling within hours.',
        buttonText: 'TRY FREE',
        imageSrc: '/revamp/home/resellerhosting.png',
        altText: 'Reseller interface and management preview',
    },
];

export default function HostingCards() {
    return (
        <div className="w-full container bg-linear-to-b from-[#0b3168] to-[#072249] p-4! py-10! sm:p-10 flex items-center justify-center sm:rounded-2xl">
            <div className=" w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {hostingData.map((card, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-3xl p-6 flex flex-col justify-between shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden "
                    >
                        {/* Top Content Area */}
                        <div>
                            <h3 className="text-[#1a1a1a] text-[26px] font-semibold tracking-tight mb-3">
                                {card.title}
                            </h3>
                            <p className="text-[#555555] text-[15px] leading-relaxed mb-6 font-normal">
                                {card.description}
                            </p>

                            {/* Call to Action Link */}
                            <Link
                                href="#"
                                className="inline-flex items-center gap-2 text-sm font-bold tracking-wider text-black group hover:text-blue-700 transition-colors"
                            >
                                {card.buttonText}
                                <svg
                                    className="w-3.5 h-3.5 transform transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                            </Link>
                        </div>

                        {/* Bottom Visual Mockup Area */}
                        <div className=" relative w-full h-45 mt-6 flex items-end justify-center bg-gray-50/50 rounded-2xl overflow-hidden p-2">
                            {/* Replace with your Next.js images or SVGs */}
                            <div className="w-full h-full relative transition-transform duration-500 hover:scale-105">
                                <Image
                                    src={card.imageSrc}
                                    alt={card.altText}
                                    fill
                                    className="object-cover object-left"
                                    sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 25vw"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}