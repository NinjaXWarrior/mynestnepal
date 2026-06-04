import React from 'react';

export default function ZohoProductsSection() {
    // Mock data representing the grid items
    const products = [
        { id: 1, name: 'SalesIQ', iconColor: 'text-red-500', iconType: 'cube' },
        { id: 2, name: 'SalesIQ', iconColor: 'text-green-600', iconType: 'funnel' },
        { id: 3, name: 'SalesIQ', iconColor: 'text-blue-500', iconType: 'link' },
        { id: 4, name: 'SalesIQ', iconColor: 'text-blue-600', iconType: 'mail-arrow' },
        { id: 5, name: 'SalesIQ', iconColor: 'text-red-400', iconType: 'megaphone' },
        { id: 6, name: 'SalesIQ', iconColor: 'text-yellow-500', iconType: 'envelope' },
        { id: 7, name: 'Voice', iconColor: 'text-blue-500', iconType: 'folder' },
    ];

    // Tripling the array to match your 3-row layout structure in the image
    const allProducts = [...products, ...products, ...products];

    // Helper function to render simple SVG icons based on the type
    const renderIcon = (type, colorClass) => {
        const baseClass = `w-8 h-8 ${colorClass}`;
        switch (type) {
            case 'cube':
                return (
                    <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-5.25v9" />
                    </svg>
                );
            case 'funnel':
                return (
                    <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
                    </svg>
                );
            case 'link':
                return (
                    <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                    </svg>
                );
            case 'mail-arrow':
                return (
                    <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                );
            case 'megaphone':
                return (
                    <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                    </svg>
                );
            case 'envelope':
                return (
                    <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                );
            case 'folder':
                return (
                    <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-19.5 0A2.25 2.25 0 004.5 15h15a2.25 2.25 0 002.25-2.25m-19.5 0v.243a2.25 2.25 0 001.07 1.916l7.5 4.615a2.25 2.25 0 002.36 0l7.5-4.615a2.25 2.25 0 001.07-1.916V12.75" />
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <section id='all-products' className=" py-16  px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-[#FFDA99] to-[#FFF2E0]"

        >
            <div className="container mx-auto text-center">

                {/* Header Section */}
                <h2 className="text-4xl font-bold text-gray-900 tracking-tight sm:text-5xl">
                    Explore Zoho Products
                </h2>
                <p className="mt-4 text-base sm:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                    Give life to your data-driven insights with the Ultimate tool you need to create and connect.
                    Supercharge your Microsoft today.
                </p>

                {/* Product Cards Grid */}
                <div className="mt-14 flex gap-8 items-center justify-between flex-wrap">
                    {allProducts.map((product, index) => {
                        // Replicating the fade effect on the 3rd row seen in the original image
                        const isLastRow = index >= 14;

                        return (
                            <div
                                key={index}
                                className={` relative overflow-hidden rounded-b-2xl p-5 size-40  flex flex-col items-center justify-center group    transition-shadow duration-200 cursor-pointer ${isLastRow ? 'opacity-40' : 'opacity-100'
                                    }`}
                            >
                                <div className="absolute inset-0 ">
                                    <div className="bg-white border border-gray-100 group-hover:translate-y-[35%] transition-all duration-300 rounded-2xl overflow-hidden size-40"></div>
                                </div>
                                <div className="relative z-10 flex flex-col items-center ">
                                    <div className="mb-4">
                                        {<svg xmlns="http://www.w3.org/2000/svg" width="38" className="group-hover:scale-160  transition-all duration-300" height="41" viewBox="0 0 38 41" fill="none">
                                            <g clip-path="url(#clip0_57241_9120)">
                                                <path d="M36.2444 10.8457C36.2444 10.5826 36.0941 10.3055 35.8617 10.167L19.3661 0.526493C19.1201 0.387979 18.8331 0.387979 18.5871 0.526493L2.09141 10.167C1.87275 10.3055 1.69508 10.5549 1.70875 10.8457V30.1407C1.70875 30.4177 1.85908 30.6809 2.09141 30.8194L18.5871 40.4738C18.7921 40.5985 19.0927 40.6262 19.3661 40.4738L35.8617 30.8333C36.1077 30.6947 36.2444 30.4316 36.2444 30.1545V10.8457ZM18.9697 2.10555L33.9074 10.8457L25.5707 15.7214L20.6917 12.8819C21.2657 12.3832 21.6347 11.6491 21.6347 10.818C21.6347 9.3221 20.4321 8.11703 18.9697 8.11703C17.5074 8.11703 16.3047 9.33595 16.3047 10.818C16.3047 11.6491 16.6737 12.3971 17.2614 12.8957L12.3961 15.7491L4.03208 10.8596L18.9697 2.10555ZM10.0864 24.2816C10.2777 24.1707 10.4827 24.1153 10.6877 24.1153C11.1114 24.1153 11.5077 24.337 11.7401 24.7248C12.0681 25.3066 11.8767 26.0684 11.3027 26.4008C10.7287 26.7333 9.97708 26.5393 9.64908 25.9576C9.48508 25.6805 9.44408 25.3481 9.52608 25.0295C9.60808 24.711 9.81308 24.4478 10.0864 24.2816ZM18.9561 12.037C18.2864 12.037 17.7397 11.4829 17.7397 10.8042C17.7397 10.1255 18.2864 9.57142 18.9561 9.57142C19.6257 9.57142 20.1724 10.1255 20.1724 10.8042C20.1724 11.4829 19.6257 12.037 18.9561 12.037ZM18.9697 13.6853L24.0127 16.6356L18.9697 19.586L13.9267 16.6356L18.9697 13.6853ZM19.7487 20.9572L24.7917 18.0069V23.9076L19.7487 26.8579V20.9572ZM3.25308 12.217L11.5897 17.0927V22.7995C11.5214 22.7718 11.4394 22.7579 11.3711 22.7302C10.6741 22.5501 9.96341 22.6333 9.34841 23.0072C8.73341 23.3674 8.28241 23.9491 8.10475 24.6555C7.92708 25.3481 8.00908 26.0822 8.37808 26.7055C8.73341 27.3289 9.30741 27.786 10.0044 27.966C10.2367 28.0353 10.4691 28.063 10.7014 28.063C11.1661 28.063 11.6307 27.9383 12.0407 27.7028C12.7514 27.2873 13.2024 26.5947 13.3254 25.8329L15.7171 27.2319C15.8401 27.3012 15.9767 27.3427 16.0997 27.3427C16.3731 27.3427 16.6327 27.2042 16.7694 26.9549C16.9881 26.5809 16.8514 26.0961 16.4824 25.8745L13.1341 23.9214V18.0069L18.1771 20.9572V38.4376L3.25308 29.6974V12.217ZM19.7487 38.4376V28.6724L25.9534 25.0434C26.1994 24.9049 26.3361 24.6417 26.3361 24.3647V17.0927L34.6727 12.217V29.6974L19.7487 38.4376Z" fill="#E42527" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_57241_9120">
                                                    <rect width="37.5833" height="41" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>}
                                    </div>
                                    <span className="text-lg font-semibold text-gray-700 tracking-wide  transition-all duration-300 group-hover:translate-y-3 ">
                                        {product.name}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Action Button */}
                <div className="mt-12">
                    <button className="inline-flex items-center justify-center px-6 py-2.5 border border-blue-500 text-blue-600 font-medium  rounded-lg hover:bg-blue-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        View More
                    </button>
                </div>

            </div>
        </section>
    );
}