import React from 'react'
import TextMarquee from './components/TextMarquee'
import FeaturedAppsSection from './components/ZohoFeatures'
import WhyChoose from './components/WhyChoose'
import ZohoHeroSection from './components/Hero'

export default function Page() {
  return (
    <div>
        <ZohoHeroSection />
      <TextMarquee />
      <WhyChoose/>
      <FeaturedAppsSection />

    </div>
  )
}
