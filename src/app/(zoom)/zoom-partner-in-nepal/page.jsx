import React from 'react'
import TextMarquee from './components/TextMarquee'
import HeroSection from './components/Hero'
import Header from '@/components/layout/header/Header'
import WhyChoose from './components/WhyChoose'
import ZoomServicesSection from './components/ZoomFeatures'
import ZoomPlansBenefits from './components/ZoomBenefits'
import Why from '@/components/reusables/Why'
import FeatureFAQ from './components/FeatureFAQ'
import GridSections from './components/GridSections'
import CTA from './components/CTA'
import FAQS from './components/FAQ'
import Footer from '@/components/layout/footer'

export const metadata = {
    metadataBase: new URL("https://nestnepal.com/"),
    title: "Zoom Partner in Nepal | Zoom Services for Businesses - Nest Nepal",
}

export default function Page() {
    return (
        <main>
            <Header />
            <HeroSection />
            <TextMarquee />
            <WhyChoose />
            <ZoomServicesSection/>
            <FeatureFAQ/>
            <GridSections/>
            <CTA/>
            <ZoomPlansBenefits/>
            <Why/>
            <FAQS/>
            <Footer/>
        </main>
    )
}
