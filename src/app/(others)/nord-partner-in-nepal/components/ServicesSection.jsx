import Image from 'next/image';
import React from 'react';

const ServicesSection = () => {
    return (
        <section className="py-10 lg:py-16">
            <div className="container">

                {/* Top Feature Tag */}
                <div className="flex justify-center mb-4">
                    <span className="bg-[#0066FE] text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-sm">
                        Our Features
                    </span>
                </div>

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold text-center text-[#18191C] mb-14 tracking-tight">
                    What Services do we provide?
                </h2>

                {/* Feature Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">

                    {/* CARD 1: Scam & Phishing Protection */}
                    <div className="bg-[#1D1E20] text-white rounded-[28px] flex flex-col justify-between overflow-hidden min-h-[600px] shadow-sm">
                        <div className="mb-4 pt-10 px-8">
                            <h3 className="text-xl font-bold mb-3 tracking-tight">Scam and phishing protection</h3>
                            <p className="text-sm font-normal leading-relaxed">
                                You won't have to deal with dangerous websites, fake shops, and phishing links — NordVPN helps block them in real time before you enter your password or lose money.
                            </p>
                        </div>

                        {/* Graphic Container: Aligned to bottom edge */}
                        <div className="relative w-full mt-auto flex items-end justify-center">
                            <Image
                                src="/revamp/nord-vpn/service1.png"
                                alt="Scam and phishing protection mockup"
                                width={320}
                                height={288}
                                className="object-contain object-bottom w-full h-full"
                                priority
                            />
                        </div>
                    </div>

                    {/* CARD 2: Malware Protection */}
                    <div className="bg-[#3E5FFF] text-white rounded-[28px] flex flex-col justify-between overflow-hidden min-h-[600px] shadow-sm">
                        <div className="mb-4 pt-10 px-8">
                            <h3 className="text-xl font-bold mb-3 tracking-tight">Malware protection</h3>
                            <p className="text-sm font-normal leading-relaxed">
                                NordVPN helps protect your devices from viruses and other malware by scanning your downloading files. No reactive cleanup, damage, or heavy software slowing you down.
                            </p>
                        </div>

                        {/* Graphic Container: Center-bottom layout */}
                        <div className="relative w-full mt-auto flex items-end justify-center ">
                            <Image
                                src="/revamp/nord-vpn/service2.png"
                                alt="Malware protection folder graphic"
                                width={320}
                                height={288}
                                className="object-contain object-bottom w-full h-full"
                                priority
                            />
                        </div>
                    </div>

                    {/* CARD 3: Ad & Tracker Blocking */}
                    <div className="bg-[#EDF0F7] text-[#18191C] rounded-[28px] flex flex-col justify-between overflow-hidden min-h-[600px] shadow-sm">
                        <div className="mb-4 pt-10 px-8">
                            <h3 className="text-xl font-bold mb-3 tracking-tight">Ad and tracker blocking</h3>
                            <p className="text-sm font-normal leading-relaxed">
                                You don't have to worry about online tracking and intrusive ads — NordVPN helps block them automatically so that websites can't gather extensive personal information about you.
                            </p>
                        </div>

                        {/* Graphic Container: Standard base alignment */}
                        <div className="relative w-full  mt-auto flex items-end justify-center ">
                            <Image
                                src="/revamp/nord-vpn/service3.png"
                                alt="Ad and tracker blocking dashboard mockup"
                                width={320}
                                height={288}
                                className="object-contain object-bottom w-full h-full"
                                priority
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ServicesSection;