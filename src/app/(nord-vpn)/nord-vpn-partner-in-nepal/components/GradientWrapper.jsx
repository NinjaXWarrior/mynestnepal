import Image from 'next/image'
import React from 'react'

export default function GradientWrapper({ 
    children, 
    gradientUrl, 
    mobileGradientUrl, // New prop for screens below 2xl
    gradientClassName, 
    customGradientStyle, 
    whiteOverlay = true 
}) {
    return (
        <div 
            className="h-full w-full relative overflow-hidden"
            style={customGradientStyle}
        >
            {/* Desktop Image Layer (Visible on 2xl and larger) */}
            {gradientUrl && (
                <div className={`absolute inset-0 -z-10 hidden 2xl:block ${gradientClassName}`}>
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
                <div className={`absolute inset-0 -z-10 block 2xl:hidden ${gradientClassName}`}>
                    <Image 
                        src={mobileGradientUrl || gradientUrl} // Fallback to desktop img if mobile isn't provided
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