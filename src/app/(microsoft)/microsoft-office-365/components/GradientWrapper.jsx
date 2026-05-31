import Image from 'next/image'
import React from 'react'

export default function GradientWrapper({ children, gradientUrl = "/revamp/microsoft/gradient.webp", gradientClassName }) {
    return (
        <div className="h-full w-full relative">
            <Image src={gradientUrl} alt="gradient background" fill className={`object-cover object- opacity-25 ${gradientClassName}`} />
            <div className="absolute inset-0 bg-linear-to-t from-white"></div>
                <div className="relative">
                {children}
                </div>
        </div>
    )
}
