import HoverButton from '@/components/ui/HoverButton';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

const STORAGE_TIERS = ['1GB', '5GB', '10GB', '25GB', '50GB', '100GB', '500GB', '1TB'];
const STORAGE_PRICES = [1, 5, 10, 25, 50, 100, 500, 1000];

export default function AdditionalPurchases({ onBack }) {
    const [storageIndex, setStorageIndex] = useState(2); // default: 10GB

    const addOns = [
        {
            title: "Contact Center Add-On",
            desc: "Buy calling plans and agent licenses for our built-in telephony platform",
            icon: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782711512/Image-8_no5czi.png"
        },
        {
            title: "Digital Signature Add-On",
            desc: "Buy additional credits to distribute documents for digital signatures",
            icon: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782711512/Image-7_zscxz3.png"
        },
        {
            title: "Vani",
            desc: "Collaborate on an infinite canvas",
            icon: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782711512/Image-6_a2g7wc.png"
        },
        {
            title: "Zoho Social",
            desc: "Manage your brands on social media",
            icon: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782711511/Image-5_xl5xcj.png"
        },
        {
            title: "Zoho Forms",
            desc: "Build online forms for every business need",
            icon:"https://res.cloudinary.com/dltfmxs9j/image/upload/v1782711511/Image-4_nvgc2m.png"
        },
        {
            title: "Zoho Tables",
            desc: "Modern spreadsheet-database hybrid to organise work and data",
            icon: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782711511/Image-3_igbmyi.png"
        },
        {
            title: "Zoho ZeptoMail",
            desc: "Deliver transactional emails reliably",
            icon: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782711511/Image_djsxrf.png"
        },
        {
            title: "Zoho Analytics",
            desc: "Turn raw data into insightful reports and dashboards",
            icon:"https://res.cloudinary.com/dltfmxs9j/image/upload/v1782711511/Image-1_lok8hw.png"
        },
        {
            title: "Zoho Projects",
            desc: "Bring together global teams to deliver successful projects",
            icon: "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782711511/Image-2_bqhdzq.png"
        }
    ];

    return (
        <div className="rounded-2xl pb-10 rounded-tl-none bg-white px-1 lg:px-4 antialiased text-gray-800">
            <div className=" mx-auto space-y-4">
                {/* Storage Add-ons Section */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

                    {/* Zoho Mail Storage Add-on Card */}
                    <div className="lg:col-span-3 bg-white border border-gray-100 rounded-xl p-6 shadow- flex flex-col justify-between relative">
                        <div className="flex group w-fit mx-auto relative items-center cursor-pointer justify-center gap-4 mb-6">
                            <p className="font-medium text-[#000000] text-[20px]! text-center! w-fit">Zoho WorkDrive Storage Add-on</p>
                            <div className="   shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" className="opacity-40 group-hover:opacity-70 transition-opacity" width="16" height="16" viewBox="0 0 32 32">
                                    <path fill="currentColor" d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14s14-6.268 14-14S23.732 2 16 2m0 11a1 1 0 0 1 1 1v9a1 1 0 1 1-2 0v-9a1 1 0 0 1 1-1m0-2a1.5 1.5 0 1 1 0-3a1.5 1.5 0 0 1 0 3"></path>
                                </svg>
                                <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-95 z-20 opacity-0 invisible -translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200">
                                    <div className="bg-blue-500 text-white font-medium text-sm rounded-xl px-3 py-2.5 shadow-xl leading-relaxed">
                                        Expand your WorkDrive storage with flexible plans. Choose from 1GB up to 1TB to match your team&apos;s needs.
                                    </div>
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-blue-500" />
                                </div>
                            </div>
                        </div>

                        <div className="px-4 mb-4 mt-10">
                            <div className="relative">
                                <div
                                    className="absolute -top-10 bg-white text-[#0066ff] text-sm font-bold px-3 py-1 rounded-lg border-2 border-[#0066ff] -translate-x-1/2 before:content-[''] before:absolute before:top-full before:left-1/2 before:-translate-x-1/2 before:border-[7px] before:border-transparent before:border-t-[#0066ff] after:content-[''] after:absolute after:top-[calc(100%-1px)] after:left-1/2 after:-translate-x-1/2 after:border-[6px] after:border-transparent after:border-t-white"
                                    style={{ left: `calc(${(storageIndex / 7) * 100}% + ${8 - 0.16 * (storageIndex / 7) * 100}px)` }}
                                >
                                    {STORAGE_TIERS[storageIndex]}
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="7"
                                    step="1"
                                    value={storageIndex}
                                    onChange={(e) => setStorageIndex(Number(e.target.value))}
                                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0066ff]"
                                />
                            </div>
                        </div>

                        <div className="text-center mt-auto">
                            <div className="text-[#0780F8] font-bold text-2xl flex items-baseline justify-center">
                                <span>NRP</span>
                                <span className="text-4xl ml-0.5">{STORAGE_PRICES[storageIndex] / 10}</span>
                            </div>
                            <p className="text-sm text-[#000000] font-medium mt-1">/year for {STORAGE_TIERS[storageIndex]}</p>
                        </div>
                    </div>

                    {/* Zoho WorkDrive Storage Add-on Card */}
                    <div className="lg:col-span-2 bg-white border border-gray-100 rounded-xl p-6">
                        <div className="flex relative w-fit mx-auto group cursor-pointer items-center justify-center gap-4 mb-10">
                            <p className="font-medium text-[#000000] text-[20px]! text-center! w-fit">Zoho WorkDrive Storage Add-on</p>
                            <div className=" shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" className="opacity-40 group-hover:opacity-70 transition-opacity" width="16" height="16" viewBox="0 0 32 32">
                                    <path fill="currentColor" d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14s14-6.268 14-14S23.732 2 16 2m0 11a1 1 0 0 1 1 1v9a1 1 0 1 1-2 0v-9a1 1 0 0 1 1-1m0-2a1.5 1.5 0 1 1 0-3a1.5 1.5 0 0 1 0 3"></path>
                                </svg>
                                <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-85 z-20 opacity-0 invisible -translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200">
                                    <div className="bg-blue-500 text-white font-medium text-sm rounded-xl px-3 py-2.5 shadow-xl leading-relaxed">
                                        Fixed storage bundles billed annually. Prices shown are per organization, not per user.
                                    </div>
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-blue-500" />
                                </div>
                            </div>
                        </div>

                        <table className="w-full  text-sm text-left text-[#000000">
                            <thead>
                                <tr className="font-normal text-lg border-none">
                                    <th className="pb-4 font-medium">Storage</th>
                                    <th className="pb-4 font-medium text-right">Price/year</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 font-medium text-base">
                                <tr>
                                    <td className="py-2">100GB</td>
                                    <td className="py-2 text-right">NRP144</td>
                                </tr>
                                <tr>
                                    <td className="py-2">1TB</td>
                                    <td className="py-2 text-right">NRP348</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Main Grid of App Add-ons */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {addOns.map((addon, index) => (
                        <div key={index} className="bg-white border border-gray-100 rounded-xl p-6 shadow- flex flex-col justify-between items-start space-y-5">
                            <div className="flex items-start space-x-4 w-full">
                                <div className="bg-[#F3F3F4] p-3 rounded-xl shrink-0">
                                    <Image
                                        src={addon.icon}
                                        alt={addon.title}
                                        width={40}
                                        height={40}
                                        className="w-10 h-10"
                                    />
                                </div>
                                <div className="space-y-1 text-[#000000]">
                                    <h3 className="font-medium text-base sm:text-xl tracking-tight">{addon.title}</h3>
                                    <p className="text-sm leading-relaxed font-medium">{addon.desc}</p>


<Link href={`https://wa.me/9779815111199?text=Hello%20Zoho%20Sales%20Team,%20I%20am%20interested%20in%20the%20${encodeURIComponent(addon.title)}%20add-on.%20Please%20provide%20more%20details.`} target="_blank" rel="noopener noreferrer">
                                    <HoverButton className="w-fit mt-3 bg-[#0A81FC] hover:[#0A81FC] text-white text-sm font-semibold px-4! py-1.5! rounded-full!">
                                        Contact Sales
                                    </HoverButton>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Back Button Footer */}
                <div className="flex justify-center pt-4">
                    <HoverButton onClick={onBack} className="flex items-center space-x-2 text-[#0780F8] border border-[#0780F8] bg-tranparent px-5! py-2! rounded-full text-base font-bold">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                        </svg>
                        <span>Back to pricing plans</span>
                    </HoverButton>
                </div>

            </div>
        </div>
    );
}