import Image from 'next/image'
import React from 'react'

export default function GradientWrapper({ 
  children, 
  gradientUrl = "/revamp/microsoft/gradient.webp", 
  gradientClassName, 
  customGradientStyle, 
  whiteOverlay = true 
}) {
    return (
        <div 
          className="min-h-[95vh] w-full relative flex flex-col"
          style={customGradientStyle}
        >
          {gradientUrl && (
            <Image 
              src={gradientUrl} 
              alt="gradient background" 
              fill 
              priority /* Added to prevent flashing on hero load */
              className={`object-fill w-full h-full ${gradientClassName}`} 
            />
          )}
          
          {whiteOverlay && (
            <div className="absolute inset-0 bg-linear-to-t from-white z-5"></div>
          )}
          
          {/* Added flex-1 and min-h to let content scale perfectly within the 80vh frame */}
          <div className="relative z-10 w-full min-h-[80vh] flex flex-col">
            {children}
          </div>
        </div>
    )
}