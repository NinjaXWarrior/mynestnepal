'use client';

import { GoogleIcon } from '@/icons/Google';
import { Microsoft365Icon } from '@/icons/microsoft';
import { ZohoMailIcon } from '@/icons/Zoho';
import Image from 'next/image';
import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function EmailSolutions() {
    const solutionSectionRef = useRef([]);
    const solutionImagesRef = useRef([]);
    const solutionImageContainerRef = useRef(null);

    const solutions = [
        {
            id: 'web-hosting',
            id: 'web-hosting',
            badge: 'Web Hosting',
            title: 'Google Workspace',
            description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
            logoPlaceholder: 'google',
            image: '/revamp/home/google.webp',
        },
        {
            id: 'office-365',
            badge: 'Web Hosting',
            title: 'Microsoft Office 365',
            description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
            logoPlaceholder: 'microsoft',
            image: '/revamp/home/microsoft.webp',
        },
        {
            id: 'zoho-mail',
            badge: 'Web Hosting',
            title: 'Zoho Mail',
            description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
            logoPlaceholder: 'zoho',
            image: '/revamp/home/zoho.webp',
        },
        {
            id: 'google-workspace',
            badge: 'Web Hosting',
            title: 'Google Workspace',
            description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
            logoPlaceholder: 'google',
            image: '/revamp/home/google.webp',
        },
        {
            id: 'officse-365',
            id: 'officse-365',
            badge: 'Web Hosting',
            title: 'Microsoft Office 365',
            description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
            logoPlaceholder: 'microsoft',
            image: '/revamp/home/microsoft.webp',
        }
    ];

    useEffect(() => {
        // Only apply animations if screen width is greater than 1024px (lg breakpoint)
        if (window.innerWidth <= 1024) {
            return;
        }

        const sections = sectionRefs.current;

        sections.forEach((section, index) => {
            if (section) {
                ScrollTrigger.create({
                    trigger: section,
                    start: 'top 60%',
                    end: 'bottom 40%',
                    onEnter: () => {
                        setActiveIndex(index);
                        animateImageChange();
                    },
                    onEnterBack: () => {
                        setActiveIndex(index);
                        animateImageChange();
                    },
                });
            }
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    });

    // Animate image change with clipPath inset
    const animateImageChange = () => {
        // Only animate if screen width is greater than 1024px
        if (window.innerWidth <= 1024 || !currentImageRef.current) return;

        // Animate clipPath from hidden (inset 50%) to visible (inset 0%)
        gsap.fromTo(
            currentImageRef.current,
            {
                scale: 0.8,
                opacity: 0
            },
            {
                scale: 1,
                opacity: 1,
                duration: 0.8,
                ease: 'power3.out'
            }
        );
    };

    // Mouse movement animation - image center follows cursor when hovering in right column
    useEffect(() => {
        // Only apply mouse movement animation if screen width is greater than 1024px
        if (window.innerWidth <= 1024) {
            return;
        }

        let isInFixedMode = false;

        const isMouseInRightColumn = (mouseX, mouseY) => {
            if (!rightColumnRef.current) return false;

            const rightRect = rightColumnRef.current.getBoundingClientRect();
            return (
                mouseX >= rightRect.left &&
                mouseX <= rightRect.right &&
                mouseY >= rightRect.top &&
                mouseY <= rightRect.bottom
            );
        };

        const handleMouseMove = (e) => {
            if (!currentImageRef.current || !rightColumnRef.current) return;

            const { clientX, clientY } = e;
            const inRightColumn = isMouseInRightColumn(clientX, clientY);

            if (inRightColumn) {
                if (!isInFixedMode) {
                    // First time entering - capture current position
                    const rect = currentImageRef.current.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;

                    // Set fixed position at current location first
                    gsap.set(currentImageRef.current, {
                        position: 'fixed',
                        left: centerX,
                        top: centerY,
                        xPercent: -50,
                        yPercent: -50,
                    });

                    isInFixedMode = true;
                }

                // Get container bounds
                const containerRect = rightColumnRef.current.getBoundingClientRect();
                const imageRect = currentImageRef.current.getBoundingClientRect();

                // Calculate half dimensions of the image
                const halfWidth = imageRect.width / 2;
                const halfHeight = imageRect.height / 2;

                // Constrain cursor position within container bounds, accounting for image size
                const constrainedX = Math.max(
                    containerRect.left + halfWidth,
                    Math.min(clientX, containerRect.right - halfWidth)
                );
                const constrainedY = Math.max(
                    containerRect.top + halfHeight,
                    Math.min(clientY, containerRect.bottom - halfHeight)
                );

                // Now animate to constrained cursor position
                gsap.to(currentImageRef.current, {
                    left: constrainedX,
                    top: constrainedY,
                    duration: 0.6,
                    ease: 'power2.out'
                });
            } else {
                if (isInFixedMode) {
                    // Mouse left right column - return to sticky position
                    gsap.to(currentImageRef.current, {
                        duration: 0.8,
                        ease: 'elastic.out(1, 0.5)',
                        clearProps: 'position,left,top,xPercent,yPercent'
                    });
                    isInFixedMode = false;
                }
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    });

    return (
        <section className="py-16 xl:px-0 container text-gray-900">

            {/* Top Header Section */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 border-b border-gray-100 pb-10 mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 max-w-xl">
                    Choose Your Email Solution Plan
                </h2>
                <p className="text-sm md:text-base text-gray-500 max-w-xs md:text-right leading-relaxed">
                    Tailored Plans to Elevate and Empower Every Aspect of Your Online Presence
                </p>
            </div>

            {/* Main Container with Timeline Line layout */}
            <div className="relative lg:grid lg:grid-cols-12 lg:gap-16" ref={solutionImageContainerRef}>

                {/* Left Column: Scrolling Content Sections */}
                <div className="lg:col-span-6 flex flex-col gap-40">
                    {/* Continuous Vertical Central Timeline Line (hidden on small/mobile devices) */}
                    <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-gray-200" />

                    {solutions.map((item, index) => (
                        <div
                            key={item.id}
                            ref={(el) => (sectionRefs.current[index] = el)}
                            className="relative pl-20"
                        >
                            {/* Timeline Icon Node Badge */}
                            <div className="hidden lg:flex absolute left-0 -translate-x-1/2 w-12 h-12 rounded-full bg-white border border-gray-100 shadow-md items-center justify-center z-10 font-bold text-lg text-slate-700">
                                {item.logoPlaceholder === 'google' && <span className="text-blue-600 font-extrabold"><GoogleIcon className="size-8"/></span>}
                                {item.logoPlaceholder === 'microsoft' && <span className="text-indigo-500 text-sm"><Microsoft365Icon className="size-8"/></span>}
                                {item.logoPlaceholder === 'zoho' && <span className="text-blue-500 text-xs"><ZohoMailIcon className="size-7" /></span>}
                            </div>

                            {/* Content Text Block */}
                            <div className="space-y-4">
                                <div>
                                    <span className="inline-block home-badge text-xs font-semibold px-3 py-1 rounded-full border-blue-100">
                                        {item.badge}
                                    </span>
                                </div>

                                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                                    {item.title}
                                </h3>

                                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                                    {item.description}
                                </p>

                                <div className="pt-2">
                                    <button className="bg-linear-to-br from-[#1A326D] to-[#045DC3] hover:bg-[#0B2A6B] text-white text-xs font-medium px-6 py-3 rounded-lg shadow-sm transition-colors duration-200">
                                        Check Plans
                                    </button>
                                </div>
                            </div>

                            {/* Mobile Image (shown only on small screens) */}
                            <div className="lg:hidden mt-8">
                                <Image
                                    src={item.image}
                                    height={1000}
                                    width={1000}
                                    alt={item.title}
                                    className="w-full object-contain rounded-lg"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Column: Stacked Images with ClipPath Reveal */}
                <div className="hidden lg:block lg:col-span-6 h-full relative">
                    <div className="sticky top-[20%] w-full aspect-video pointer-events-none">
                        {/* All images stacked on top of each other */}
                        {solutions.map((item, index) => (
                            <div
                                key={item.id}
                                ref={(el) => (solutionImagesRef.current[index] = el)}
                                className="absolute inset-0 w-full h-full"
                                style={{
                                    clipPath: 'inset(100% 0% 0% 0%)',
                                    zIndex: index + 1,
                                }}
                            >
                                <Image
                                    src={item.image}
                                    height={1000}
                                    width={1000}
                                    alt={item.title}
                                    className="w-full aspect-video bg-white object-cover rounded-lg"
                                />
                            </div>
                        ))}
                    </div>
                </div>

            </div>

        </section>
    );
}
