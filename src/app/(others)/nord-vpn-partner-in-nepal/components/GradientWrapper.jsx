import Image from 'next/image'
import React from 'react'

export default function GradientWrapper({ children, gradientUrl, gradientClassName, customGradientStyle, whiteOverlay = true }) {
    return (
        <div 
            className="h-full w-full relative overflow-hidden"
            // The CSS gradient lives here
            style={customGradientStyle}
        >
            {/* The Image layer - lowered z-index to stay behind content but potentially over the CSS bg if opacity < 100 */}
            {gradientUrl && (
                <div className={`absolute inset-0 -z-10 ${gradientClassName}`}>
                    <Image 
                        src={gradientUrl} 
                        alt="gradient background" 
                        fill 
                        className="object-cover"
                        priority 
                    />
                </div>
            )}
            
            {whiteOverlay && <div className="absolute inset-0 bg-gradient-to-t from-white -z-10"></div>}
            
            {/* The Content layer - forced to the front */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    )
}