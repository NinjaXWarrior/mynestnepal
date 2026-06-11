import Image from 'next/image';
import React from 'react';

// Centralized Content Object for clean updates
const ZOOM_SERVICES_DATA = {
    heading: "What’s included in our Nord VPN Service?",
    col1: {
        mainVisual: "/revamp/nord-vpn/vpn_service1.png",
        osBadges: "/revamp/nord-vpn/operating_system.svg"
    },
    col2: {
        setupCard: {
            tag: "VPN Security",
            icon: "/revamp/nord-vpn/wifi.svg",
            title: "Licensing & Setup",
            desc: "Fast, secure, and private internet access powered by advanced encryption and global high-speed servers."
        },
        serversCard: {
            graphic: "/revamp/nord-vpn/countries.svg",
            desc: "Choose from thousands of VPN servers covering 212+ locations."
        },
        monitorCard: {
            tag: "Dark Web Monitor",
            icon: "/revamp/nord-vpn/safer.svg",
            title: "Get alerted when your data is exposed",
            desc: "Receive instant notifications if your email or personal details appear in data breaches."
        }
    },
    col3: {
        mapVisual: "/revamp/nord-vpn/vpn_service2.png",
        lockCard: {
            tag: "Password management",
            icon: "/revamp/nord-vpn/lock.svg",
            title: "Simplify and secure your logins",
            desc: "Store and manage passwords safely while enabling quick and secure access across all devices."
        }
    },
    col4: {
        antivirusCard: {
            tag: "Threat Protection",
            icon: "/revamp/nord-vpn/flash.svg",
            title: "Stay safe from online threats automatically",
            desc: "Block malware, phishing attempts, trackers, and ads in real time without any manual setup."
        },
        dashboardVisual: "/revamp/nord-vpn/vpn_service3.png"
    }
};

const NordVPNServicesGrid = () => {
    return (
        <section className="py-20 w-full overflow-hidden bg-white relative">

            {/* LEFT-CENTER VIGNETTE BLOB (Blue tint fading out uniformly) */}
            <div
                className="absolute left-[-5%] top-1/2 -translate-y-1/2 w-[450px] h-[450px] pointer-events-none opacity-90 blur-[100px] rounded-full"
                style={{
                    background: "linear-gradient(148.2deg, rgba(171, 222, 250, 0.43) 64.76%, rgba(255, 255, 255, 0.43) 90.6%, rgba(255, 234, 220, 0.43) 114.94%)"

                }}
            />

            {/* RIGHT-CENTER VIGNETTE BLOB (Warm tint fading out uniformly) */}
            <div
                className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[450px] h-[450px] pointer-events-none opacity-90 blur-[100px] rounded-full"
                style={{
                    background: "linear-gradient(148.2deg, rgba(171, 222, 250, 0.43) 64.76%, rgba(255, 255, 255, 0.43) 90.6%, rgba(255, 234, 220, 0.43) 114.94%)"

                }}
            />

            {/* MAIN CONTENT CONTAINER */}
            <div className="container relative z-10">

                {/* Heading */}
                <div className="mb-14 text-left">
                    <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-[#18191C] tracking-tight leading-tight">
                        {ZOOM_SERVICES_DATA.heading}
                    </h2>
                </div>

                {/* Main Bento Grid Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start w-full">

                    {/* COLUMN 1: Visual Asset & OS Support Deck */}
                    <div className="flex flex-col gap-6 w-full h-full">
                        {/* Main Visual Card */}
                        <div className="relative rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden bg-[#F3F4F9] h-[380px] lg:h-[400px] flex items-end justify-center">
                            <Image
                                src={ZOOM_SERVICES_DATA.col1.mainVisual}
                                alt="User interacting with phone interface"
                                width={320}
                                height={400}
                                className="object-cover object-bottom w-full h-full"
                                priority
                            />
                        </div>

                        {/* OS/Platforms Support Badges */}
                        <div className="border border-slate-200/60 rounded-2xl p-5 bg-white shadow-sm flex items-center justify-center h-[76px]">
                            <Image
                                src={ZOOM_SERVICES_DATA.col1.osBadges}
                                alt="Supported Operating Systems"
                                width={220}
                                height={30}
                                className="object-contain w-auto h-auto"
                                priority
                            />
                        </div>
                    </div>

                    {/* COLUMN 2: Providers & Flags + Dark Web Monitor */}
                    <div className="flex flex-col gap-6 w-full h-full">
                        {/* Leading VPN Provider Card */}
                        <div className="border border-slate-200/60 rounded-3xl p-6 lg:p-7 bg-white shadow-sm flex flex-col justify-between min-h-[200px]">
                            <div>
                                <div className="flex items-center gap-2 text-[11px] font-bold text-[#3E5FFF] uppercase tracking-wider mb-2.5">
                                    <Image
                                        src={ZOOM_SERVICES_DATA.col2.setupCard.icon}
                                        alt="WiFi signal status indicator"
                                        width={14}
                                        height={14}
                                        className="object-contain"
                                    />
                                    {ZOOM_SERVICES_DATA.col2.setupCard.tag}
                                </div>
                                <h3 className="text-lg lg:text-xl font-bold text-[#18191C] mb-2 leading-snug">
                                    {ZOOM_SERVICES_DATA.col2.setupCard.title}
                                </h3>
                                <p className="text-xs lg:text-sm text-[#696A6D] leading-relaxed">
                                    {ZOOM_SERVICES_DATA.col2.setupCard.desc}
                                </p>
                            </div>
                            <p className="text-[#3E5FFF] text-[11px] font-bold flex items-center gap-1.5 mt-4 cursor-pointer hover:underline">
                                VPN SERVICE
                                <Image
                                    src="/revamp/nord-vpn/sum.svg"
                                    alt="Expand element icon"
                                    width={14}
                                    height={14}
                                    className="object-contain"
                                />
                            </p>
                        </div>

                        {/* Multi-country Server Card */}
                        <div className="border border-slate-200/60 rounded-3xl p-5 bg-white shadow-sm flex flex-col justify-center items-center text-center min-h-[110px]">
                            <div className="mb-2">
                                <Image
                                    src={ZOOM_SERVICES_DATA.col2.serversCard.graphic}
                                    alt="Global flag location maps"
                                    width={220}
                                    height={50}
                                    className="object-contain h-auto w-auto"
                                />
                            </div>
                            <p className="text-[12px] text-[#696A6D] max-w-[230px] leading-relaxed">
                                {ZOOM_SERVICES_DATA.col2.serversCard.desc}
                            </p>
                        </div>

                        {/* Dark Web Monitor Card */}
                        <div className="border border-slate-200/60 rounded-3xl p-6 lg:p-7 bg-white shadow-sm flex flex-col justify-start min-h-[160px]">
                            <div className="flex items-center gap-2 text-[11px] font-bold text-[#3E5FFF] uppercase tracking-wider mb-2.5">
                                <Image
                                    src={ZOOM_SERVICES_DATA.col2.monitorCard.icon}
                                    alt="Privacy shield alert emblem"
                                    width={14}
                                    height={14}
                                    className="object-contain"
                                />
                                {ZOOM_SERVICES_DATA.col2.monitorCard.tag}
                            </div>
                            <h3 className="text-lg lg:text-xl font-bold text-[#18191C] mb-2 leading-snug">
                                {ZOOM_SERVICES_DATA.col2.monitorCard.title}
                            </h3>
                            <p className="text-xs lg:text-sm text-[#696A6D] leading-relaxed">
                                {ZOOM_SERVICES_DATA.col2.monitorCard.desc}
                            </p>
                        </div>
                    </div>

                    {/* COLUMN 3: Global Network Map + Password Management */}
                    <div className="flex flex-col gap-6 w-full h-full">
                        {/* Global Network Map Card */}
                        <div className="relative rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden h-[310px] lg:h-[330px] w-full bg-white flex items-end">
                            <Image
                                src={ZOOM_SERVICES_DATA.col3.mapVisual}
                                alt="Worldwide encrypted node network infrastructure overview"
                                width={320}
                                height={330}
                                className="object-cover w-full h-full absolute inset-0"
                                priority
                            />
                        </div>

                        {/* Password Management Card */}
                        <div className="border border-slate-200/60 rounded-3xl p-6 lg:p-7 bg-white shadow-sm flex flex-col justify-start min-h-[160px]">
                            <div className="flex items-center gap-2 text-[11px] font-bold text-[#3E5FFF] uppercase tracking-wider mb-2.5">
                                <Image
                                    src={ZOOM_SERVICES_DATA.col3.lockCard.icon}
                                    alt="Encrypted passkey vault hardware lock graphic"
                                    width={14}
                                    height={14}
                                    className="object-contain"
                                />
                                {ZOOM_SERVICES_DATA.col3.lockCard.tag}
                            </div>
                            <h3 className="text-lg lg:text-xl font-bold text-[#18191C] mb-2 leading-snug">
                                {ZOOM_SERVICES_DATA.col3.lockCard.title}
                            </h3>
                            <p className="text-xs lg:text-sm text-[#696A6D] leading-relaxed">
                                {ZOOM_SERVICES_DATA.col3.lockCard.desc}
                            </p>
                        </div>
                    </div>

                    {/* COLUMN 4: Threat Protection + Dashboard Graphic Panel */}
                    <div className="flex flex-col gap-6 w-full h-full">
                        {/* Antivirus Description Card */}
                        <div className="border border-slate-200/60 rounded-3xl p-6 lg:p-7 bg-white shadow-sm min-h-[190px] flex flex-col justify-start">
                            <div className="flex items-center gap-2 text-[11px] font-bold text-[#3E5FFF] uppercase tracking-wider mb-2.5">
                                <Image
                                    src={ZOOM_SERVICES_DATA.col4.antivirusCard.icon}
                                    alt="Real-time malicious threat shield indicator"
                                    width={14}
                                    height={14}
                                    className="object-contain"
                                />
                                {ZOOM_SERVICES_DATA.col4.antivirusCard.tag}
                            </div>
                            <h3 className="text-lg lg:text-xl font-bold text-[#18191C] mb-2 leading-snug">
                                {ZOOM_SERVICES_DATA.col4.antivirusCard.title}
                            </h3>
                            <p className="text-xs lg:text-sm text-[#696A6D] leading-relaxed">
                                {ZOOM_SERVICES_DATA.col4.antivirusCard.desc}
                            </p>
                        </div>

                        {/* Antivirus Premium Feature Panel Card */}
                        <div className="rounded-3xl border border-slate-200/40 shadow-sm overflow-hidden h-[310px] lg:h-[310px] w-full relative bg-slate-900">
                            <Image
                                src={ZOOM_SERVICES_DATA.col4.dashboardVisual}
                                alt="System firewall anti-malware tracking interface monitoring module"
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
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

export default NordVPNServicesGrid;