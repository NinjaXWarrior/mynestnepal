import React from 'react';
import { CheckCircle2, Calendar, X, Save } from 'lucide-react';
import Image from 'next/image';

export default function DataStrategyHero() {
    // 1. Content Data Object
    const sectionContent = {
        badge: "Transform Your Data Management",
        title: "Empower Your Data Strategy with Google Cloud Console",
        description: "Keep your digital assets safe with cutting-edge cloud security which is built for reliability, trust, and real peace of mind. From encryption to disaster recovery, we've got every angle covered.",
        features: [
            "Global edge network with response times less than 100ms.",
            "Full-page caching at the edge for instant delivery.",
            "Cloudflare Enterprise CDN & WAF included."
        ],
        ctaText: "Whatsapp Now",
        ctaLink: "https://wa.me/#"
    };

    return (
        <section className=" flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center纵">

                {/* LEFT COLUMN: TEXT CONTENT */}
                <div className="flex flex-col space-y-6 max-w-xl mx-auto lg:mx-0">
                    <span className="text-blue-600 text-sm font-semibold tracking-wide uppercase">
                        {sectionContent.badge}
                    </span>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
                        {sectionContent.title}
                    </h1>

                    <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                        {sectionContent.description}
                    </p>

                    {/* Features Mapping */}
                    <ul className="space-y-3.5 pt-2">
                        {sectionContent.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16ZM11.707 6.707C11.8892 6.5184 11.99 6.2658 11.9877 6.0036C11.9854 5.7414 11.8802 5.49059 11.6948 5.30518C11.5094 5.11977 11.2586 5.0146 10.9964 5.01233C10.7342 5.01005 10.4816 5.11084 10.293 5.293L7 8.586L5.707 7.293C5.5184 7.11084 5.2658 7.01005 5.0036 7.01233C4.7414 7.0146 4.49059 7.11977 4.30518 7.30518C4.11977 7.49059 4.0146 7.7414 4.01233 8.0036C4.01005 8.2658 4.11084 8.5184 4.293 8.707L6.293 10.707C6.48053 10.8945 6.73484 10.9998 7 10.9998C7.26516 10.9998 7.51947 10.8945 7.707 10.707L11.707 6.707Z" fill="#3174F0" />
                                </svg>
                                <span className="text-slate-700 text-sm sm:text-base">
                                    {feature}
                                </span>
                            </li>
                        ))}
                    </ul>

                    {/* WhatsApp CTA Button */}
                    <div className="pt-4">
                        <a
                            href={sectionContent.ctaLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg shadow-sm transition-colors duration-200"
                        >
                            <span>{sectionContent.ctaText}</span>
                            {/* WhatsApp Icon SVG style matching the image */}
                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 30 30" className='shrink-0'>
                                <path d="M0 0h24v24H0z" fill="none" />
                                <path fill="currentColor" d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.05-.39-1.99-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.59.19 1.13.16 1.56.1c.48-.07 1.47-.6 1.67-1.18c.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28" />
                            </svg>

                        </a>
                    </div>
                </div>

                {/* RIGHT COLUMN: INTERACTIVE VISUAL CONTAINER */}
                <div className="relative flex items-center justify-center w-full min-h-[400px] lg:min-h-[500px]">

                    <Image
                        src="/revamp/zoho/secure.png"

                        alt="Data Strategy Visualization"
                        height={1200}
                        width={1200}
                    />

                </div>

            </div>
        </section>
    );
}