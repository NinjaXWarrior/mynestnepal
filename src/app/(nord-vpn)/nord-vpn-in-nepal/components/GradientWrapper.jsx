import Image from 'next/image'
import React from 'react'

export default function GradientWrapper({ 
    children, 
    gradientUrl = "https://res.cloudinary.com/dltfmxs9j/image/upload/v1781783592/hero-bg_hoxkn7.webp", 
    mobileGradientUrl = "/revamp/nord-vpn/bg-medium.webp", 
    gradientClassName = "opacity-100", 
    customGradientStyle = {
        background: "linear-gradient(188.64deg, rgba(0, 10, 37, 0.9) 0%, rgba(0, 10, 37, 0.4) 50%, rgba(0, 10, 37, 0) 100%)"
    }, 
    whiteOverlay = false 
}) {
    return (
        <div 
            // Injects dynamic heights safely using standard tailwind classes: auto height on mobile, 95vh on lg screen sizes
            className={`h-full w-full relative overflow-hidden [--vpn-height:auto] xl:[--vpn-height:100vh] ${gradientClassName}`}
            style={{
                ...customGradientStyle,
                minHeight: "var(--vpn-height)"
            }}
        >
            {/* Desktop Image Layer (Visible on 2xl and larger) */}
            {gradientUrl && (
                <div className="absolute inset-0 -z-10 hidden 2xl:block">
                    <Image 
                        src={gradientUrl} 
                        alt="gradient background desktop" 
                        fill 
                        className="object-cover"
                        priority 
                    />
                </div>
            )}

            {/* Mobile/Tablet Image Layer (Visible below 2xl) */}
            {(mobileGradientUrl || gradientUrl) && (
                <div className="absolute inset-0 -z-10 block 2xl:hidden">
                    <Image 
                        src={mobileGradientUrl || gradientUrl} 
                        alt="gradient background mobile" 
                        fill 
                        className="object-cover"
                        priority 
                    />
                </div>
            )}
            
            {whiteOverlay && <div className="absolute inset-0 bg-gradient-to-t from-white -z-10"></div>}
            
            <div className="relative z-10">
                {children}
            </div>
        </div>
    )
}