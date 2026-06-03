import Image from 'next/image';
import React from 'react';

const ZoomServicesGrid = () => {
    return (
        <section className="bg-white py-16">
            <div className="container">
                
                {/* Heading */}
                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#18191C] tracking-tight">
                        What’s included in our Zoom Services?
                    </h2>
                </div>

                {/* Main Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">

                    {/* COLUMN 1: Visual Asset & OS Support Deck */}
                    <div className="space-y-6 w-full">
                        {/* Main Visual Card */}
                        <div className="relative rounded-3xl border border-slate-200 overflow-hidden bg-[#F3F4F9] h-[420px] flex items-end justify-center">
                            <div className="absolute z-10 " />
                            <Image
                                src="/revamp/nord-vpn/vpn_service1.png"
                                alt="User using phone with application graphic"
                                width={320}
                                height={420}
                                className="object-cover object-bottom w-full h-full"
                                priority
                            />
                        </div>

                        {/* OS/Platforms Support Badges */}
                        <div className="border border-slate-200 rounded-2xl p-5 bg-white flex items-center justify-center min-h-[76px]">
                            <Image
                                src="/revamp/nord-vpn/operating_system.svg"
                                alt="Supported Operating Systems"
                                width={220}
                                height={30}
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>


                    {/* COLUMN 2: Providers & Flags + Dark Web Monitor */}
                    <div className="space-y-6 w-full">
                        {/* Leading VPN Provider Card */}
                        <div className="border border-slate-200 rounded-3xl p-8 bg-white flex flex-col justify-between min-h-[220px]">
                            <div>
                                <div className="flex items-center gap-2 text-[12px] font-bold text-[#3E5FFF] uppercase tracking-wider mb-3">
                                    <Image
                                        src="/revamp/nord-vpn/wifi.svg"
                                        alt="WiFi icon"
                                        width={14}
                                        height={14}
                                        className="object-contain"
                                    />
                                    VPN
                                </div>
                                <h3 className="text-xl font-bold text-[#18191C] mb-2">Leading VPN provider</h3>
                                <p className="text-sm text-[#696A6D] leading-relaxed max-w-[220px]">
                                    Unmatched speed and post-quantum encryption, your new security standard for 2026.
                                </p>
                            </div>
                            <p className="text-[#3E5FFF] text-[12px] font-semibold flex items-center gap-1.5 mt-4">
                                VPN SERVICE 
                                <Image
                                    src="/revamp/nord-vpn/sum.svg"
                                    alt="Plus icon"
                                    width={16}
                                    height={16}
                                    className="object-contain"
                                />
                            </p>
                        </div>

                        {/* Multi-country Server Card */}
                        <div className="border border-slate-200 rounded-3xl p-6 bg-white flex flex-col justify-center items-center text-center min-h-[140px]">
                            <div className="mb-3">
                                <Image
                                    src="/revamp/nord-vpn/countries.svg"
                                    alt="Country flags representation"
                                    width={250}
                                    height={70}
                                    className="object-contain"
                                />
                            </div>
                            <p className="text-[13px] text-[#696A6D] max-w-[250px] leading-relaxed">
                                Choose from thousands of VPN servers covering 212+ locations.
                            </p>
                        </div>

                        {/* Dark Web Monitor Card */}
                        <div className="border border-slate-200 rounded-3xl p-8 bg-white flex flex-col justify-between min-h-[190px]">
                            <div>
                                <div className="flex items-center gap-2 text-[12px] font-bold text-blue-600 uppercase tracking-wider mb-3">
                                    <Image
                                        src="/revamp/nord-vpn/safer.svg"
                                        alt="Shield alert icon"
                                        width={16}
                                        height={16}
                                        className="object-contain"
                                    />
                                    Dark Web Monitor
                                </div>
                                <h3 className="text-xl font-bold text-[#18191C] mb-2 leading-snug">Safer accounts and peace of mind</h3>
                                <p className="text-[13px] text-[#696A6D] leading-relaxed">
                                    Get instant alerts about leaked data and minimize risk.
                                </p>
                            </div>
                        </div>
                    </div>


                    {/* COLUMN 3: Global Network Map + Password Management */}
                    <div className="space-y-6 w-full">
                        {/* Global Network Map Card */}
                        <div className="relative rounded-3xl border border-slate-200 overflow-hidden h-[384px] flex items-end">
                            <Image
                                src="/revamp/nord-vpn/vpn_service2.png"
                                alt="Global network map illustration"
                                width={320}
                                height={384}
                                className="object-cover w-full h-full absolute inset-0"
                                priority
                            />
                        </div>

                        {/* Password Management Card */}
                        <div className="border border-slate-200 rounded-3xl p-8 bg-white flex flex-col justify-between min-h-[190px]">
                            <div>
                                <div className="flex items-center gap-2 text-[12px] font-bold text-blue-600 uppercase tracking-wider mb-3">
                                    <Image
                                        src="/revamp/nord-vpn/lock.svg"
                                        alt="Key lock icon"
                                        width={16}
                                        height={16}
                                        className="object-contain"
                                    />
                                    Password management
                                </div>
                                <h3 className="text-xl font-bold text-[#18191C] mb-2 leading-snug">Never type a password again</h3>
                                <p className="text-[13px] text-[#696A6D] leading-relaxed">
                                    Ditch passwords for passkeys — an easier way to log in on all your devices.
                                </p>
                            </div>
                        </div>
                    </div>


                    {/* COLUMN 4: Antivirus Text + Premium UI Graphic Panel */}
                    <div className="space-y-6 w-full">
                        {/* Antivirus Description Card */}
                        <div className="border border-slate-200 rounded-3xl p-8 bg-white min-h-[220px] flex flex-col justify-start">
                            <div className="flex items-center gap-2 text-[12px] font-bold text-blue-600 uppercase tracking-wider mb-3">
                                <Image
                                    src="/revamp/nord-vpn/flash.svg"
                                    alt="Verified shield badge"
                                    width={16}
                                    height={16}
                                    className="object-contain"
                                />
                                A next-gen antivirus
                            </div>
                            <h3 className="text-xl font-bold text-[#18191C] mb-2 leading-snug">Invisible protection from malware</h3>
                            <p className="text-[13px] text-[#696A6D] leading-relaxed">
                                No need to think about it — automatically block phishing, malware, trackers, and ads.
                            </p>
                        </div>

                        {/* Antivirus Premium Feature Panel Card */}
                        <div className="rounded-3xl overflow-hidden h-[400px] w-full relative">
                            <Image
                                src="/revamp/nord-vpn/vpn_service3.png"
                                alt="Next-gen antivirus security dashboard graphics"
                                fill
                                sizes="(max-width: 768px) 100vw, 25vw"
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ZoomServicesGrid;