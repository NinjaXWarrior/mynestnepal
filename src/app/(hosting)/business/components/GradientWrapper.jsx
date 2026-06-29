import Image from 'next/image'
import React from 'react'

export default function GradientWrapper({
    children,
    gradientUrl = "/revamp/business/hero-bg.webp",
    mobileGradientUrl = "",
    gradientClassName = "opacity-100",
    customGradientStyle,
    whiteOverlay = false,
    blackGradientOverlay = false // Toggles both left and top cinematic shadows
}) {
    return (
        <div
            className={`h-full w-full relative overflow-hidden ${gradientClassName}`}
            style={{
                ...customGradientStyle,
                minHeight: "var(--vpn-minHeight)"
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

            {/* White bottom overlay */}
            {whiteOverlay && <div className="absolute inset-0 bg-gradient-to-t from-white -z-10"></div>}

            {/* --- BLACK LEFT & TOP GRADIENT OVERLAYS --- */}
            {blackGradientOverlay && (
                <>
                    {/* Left to Right Shadow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent -z-10" />
                    {/* Top to Bottom Shadow */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-transparent -z-10" />
                </>
            )}

            <div className="relative z-10">
                {children}
            </div>
        </div>
    )
}