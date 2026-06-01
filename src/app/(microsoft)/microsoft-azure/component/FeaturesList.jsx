import React from 'react';
import azureData from "@/data/microsoft-azure.json";

export default function AzureFeatures() {
    const { badge, items } = azureData.microsoft_azure_features_elements;

    return (
        <section
            className="relative w-full overflow-hidden bg-white py-16"
            style={{ backgroundImage: `url('/revamp/microsoft-azure/blur.webp')` }}
        >
            {/* Background with the subtle blue gradient glow and dot pattern layout */}
            <div className="absolute inset-0 z-0 opacity-40 bg-[radial-gradient(#e0f2fe_1px,transparent_1px)] [background-size:24px_24px] bg-top" />
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#e0f2fe]/30 via-transparent to-transparent" />

            <div className="relative z-10 container">
                {/* Component Header Title */}
                <h2 className="text-center font-sans font-semibold text-3xl md:text-4xl text-gray-900 mb-12 tracking-tight">
                    {badge}
                </h2>

                {/* Responsive Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="flex flex-col bg-white rounded-4xl border border-gray-100 p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_-12px_rgba(14,165,233,0.08)] transition-all duration-300 ease-out"
                        >
                            {/* Image Container Area */}
                            <div className="flex items-center justify-center min-h-[160px] mb-8 w-full mix-blend-multiply">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="max-h-36 object-contain w-auto h-auto"
                                />
                            </div>

                            {/* Title Content */}
                            <h3 className="text-[#000000] font-bold text-2xl mb-4 tracking-tight leading-snug">
                                {item.title}
                            </h3>

                            {/* Description Text Content */}
                            <p className="text-[#3D3D3D] font-normal text-base leading-relaxed tracking-normal">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}