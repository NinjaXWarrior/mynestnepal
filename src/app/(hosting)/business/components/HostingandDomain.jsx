import React from 'react';
import Image from 'next/image';
import HoverButton from '@/components/ui/HoverButton';

const DEFAULT_PLANS = [
    {
        id: 'domains',
        title: 'Domains',
        description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
        icon: <Image src="/revamp/business/domain.svg" alt="Feature Icon" width={30} height={30} className="object-contain p-0.5" />,
        buttonText: 'Check Plans',
        visualElement: (
            <div className="w-full h-full flex flex-wrap items-center justify-center gap-4 p-6 relative">
                <div className="absolute top-5 left-8 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/onenote.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute bottom-24 left-44 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/powerpoint.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute bottom-6 left-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/defender.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute top-6 right-30 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/word.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute bottom-6 right-40 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/teams.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute top-13 right-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/excel.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute bottom-6 right-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/onenote.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
            </div>
        ),
        visualClassName: "bg-gradient-to-br from-blue-50/50 to-indigo-50/40 border border-slate-100/50"
    },
    {
        id: 'hosting',
        title: 'Hosting',
        description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
        icon: <Image src="/revamp/business/dashboard.svg" alt="Feature Icon" width={30} height={30} className="object-contain p-0.5" />,
        buttonText: 'Check Plans',
        visualElement: (
            <div className="w-full h-full flex flex-wrap items-center justify-center gap-4 p-6 relative">
                <div className="absolute top-5 left-8 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/wordpress.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute bottom-24 left-44 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/nodejs.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute bottom-6 left-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/tomcat.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute top-6 right-30 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/ecommerce.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute bottom-6 right-40 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/teams.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute top-13 right-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/house.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
                <div className="absolute bottom-6 right-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
                    <Image src="/revamp/business/cloud.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
                </div>
            </div>
        ),
        visualClassName: "bg-gradient-to-br from-blue-50/50 to-indigo-50/40 border border-slate-100/50"
    },
    {
        id: 'vps',
        title: 'VPS Hosting',
        description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
        icon: <Image src="/revamp/business/dashboard.svg" alt="Feature Icon" width={30} height={30} className="object-contain p-0.5" />,
        buttonText: 'Check Plans',
        visualElement: (
            <div className="relative w-full h-full min-h-[180px]">
                <Image
                    src="/revamp/business/countries.webp"
                    alt="Global Server Map"
                    fill
                    priority
                    className="object-cover"
                />
            </div>
        ),
        visualClassName: "bg-slate-50/30"
    }
];

const HostingandDomain = ({
    title = "Choose Your Business Solution Plan",
    brandText = "Hosting&Domain",
    plans = DEFAULT_PLANS
}) => {
    return (
        <div className="w-full mx-auto container px-4 py-12 bg-white">
            {/* Header Section */}
            <div className="flex flex-col gap-4 sm:flex-row justify-between items-start sm:items-center mb-16">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#242424]">
                    {title}
                </h2>
                <span className="text-xl sm:text-3xl font-bold tracking-tight text-[#242424]">
                    {brandText}
                </span>
            </div>

            {/* Grid Container */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">

                <div className="hidden md:block absolute top-[270px] left-8 right-8 h-[1px] bg-gray-200 -z-0" />

                {/* Dynamic Plan Mapping */}
                {plans.map((plan) => (
                    <div key={plan.id || plan.title} className="flex flex-col z-10">

                        {/* Visual Box wrapper */}
                        <div className={`h-56 rounded-xl flex items-center justify-center relative overflow-hidden shadow-sm ${plan.visualClassName || 'bg-slate-50'}`}>
                            {plan.visualElement}
                        </div>

                        {/* Timeline Node Icon wrapper */}
                        <div className="my-6 flex justify-start pl-2">
                            <div className="w-10 h-10 rounded-full p-[1px] shadow-md shadow-blue-100 bg-white flex items-center justify-center">
                                <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-blue-500">
                                    {plan.icon}
                                </div>
                            </div>
                        </div>

                        {/* Content & Action buttons */}
                        <div className="flex flex-col flex-grow">
                            <h3 className="text-[26px] font-medium text-[#1D1E20] mb-4">
                                {plan.title}
                            </h3>
                            <p className="text-sm sm:text-base text-[#1D1E20] leading-relaxed mb-6">
                                {plan.description}
                            </p>
                            <HoverButton
                                className="mt-auto self-start bg-gradient-to-r from-[#1A326D] to-[#045DC3] text-white"
                            >
                                {plan.buttonText || 'Check Plans'}
                            </HoverButton>
                        </div>

                    </div>
                ))}

            </div>
        </div>
    );
};

export default HostingandDomain;