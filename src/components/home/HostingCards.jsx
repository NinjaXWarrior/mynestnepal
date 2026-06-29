"use client";
import React from 'react';
import Link from 'next/link';


const hostingData = [
    {
        title: 'Cloud Hosting',
        description: 'Build and grow your site with our fast & reliable hosting.',
        buttonText: 'VIEW PLANS',
        altText: 'Cloud hosting dashboard preview',
        video:"https://res.cloudinary.com/dltfmxs9j/video/upload/v1782462870/web_hosting_en_jzhbx8.webm"
    },
    {
        title: 'Ecommerce Hosting',
        description: 'Build your online store easily and start selling within hours.',
        buttonText: 'TRY FREE',
        altText: 'Ecommerce store product layout preview',
        video:"https://res.cloudinary.com/dltfmxs9j/video/upload/v1782463154/online_store_en_mbdwz0.webm"
    },
    {
        title: 'Wordpress Hosting',
        description: 'Build your online store easily and start selling within hours.',
        buttonText: 'TRY FREE',
        altText: 'WordPress admin dashboard preview',
        video:"https://res.cloudinary.com/dltfmxs9j/video/upload/v1782462870/wordpress_hosting_en_bf9ccx.webm"
    },
    {
        title: 'Reseller Hosting',
        description: 'Build your online store easily and start selling within hours.',
        buttonText: 'TRY FREE',
        altText: 'Reseller interface and management preview',
        video:"https://res.cloudinary.com/dltfmxs9j/video/upload/v1782462870/reseller_x1ymn7.webm"
    },
];

export default function HostingCards() {
    const handleCardMouseEnter = (e) => {
        const video = e.currentTarget.querySelector('video');
        if (video) video.play();
    };

    const handleCardMouseLeave = (e) => {
        const video = e.currentTarget.querySelector('video');
        if (video) video.pause();
    };

    return (
        <div className="w-full container bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] p-4! py-10! sm:px-10! sm:p-10 flex items-center justify-center sm:rounded-2xl">
            <div className=" w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {hostingData.map((card, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl sm:rounded-3xl hover:bg-gray-200 cursor-pointer p-6 flex flex-col justify-between shadow-xl overflow-hidden transition-[transform,opacity] duration-300 hover:scale-[1.01]"
                        onMouseEnter={handleCardMouseEnter}
                        onMouseLeave={handleCardMouseLeave}
                    >
                        {/* Top Content Area */}
                        <div>
                            <h2 className="text-[#1a1a1a] text-[26px] font-semibold tracking-tight mb-3">
                                {card.title}
                            </h2>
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
                        <div className=" relative w-full h-45 mt-6 flex items-end justify-center  rounded-2xl overflow-hidden mt-3">
                            <div className="w-full h-full ">
                                <video muted loop playsInline preload="none" aria-hidden="true" src={card.video}></video>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}