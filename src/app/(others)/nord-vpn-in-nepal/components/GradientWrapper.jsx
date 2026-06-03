import Image from 'next/image'
import React from 'react'

export default function GradientWrapper({ children, gradientUrl = "/revamp/microsoft/gradient.webp", gradientClassName , customGradientStyle, whiteOverlay=true }) {
    return (
        <div className="h-full w-full relative"
        style={customGradientStyle}
        >
          {gradientUrl && <Image src={gradientUrl} alt="gradient background" fill className={`object-cover object- opacity-25 ${gradientClassName}`} />}
          {whiteOverlay && <div className="absolute inset-0 bg-linear-to-t from-white"></div>}
                <div className="relative">
                {children}
                </div>
        </div>
    )
}
