import GradientWrapper from '@/app/(microsoft)/microsoft-office-365/components/GradientWrapper'
import Footer from '@/components/layout/footer'
import Header from '@/components/layout/header/Header'
import Why from '@/components/reusables/Why'
import TopHeader from '@/components/TopHeader'
import CTA from './components/CTA'
import FeatureFAQ from './components/FeatureFAQ'
import GridSections from './components/GridSections'
import HeroSection from './components/Hero'
import WhyChoose from './components/WhyChoose'
import ZoomPlansBenefits from './components/ZoomBenefits'
import ZoomServicesSection from './components/ZoomFeatures'
import TrustedBy from '@/components/home/TrustedBy'
import FAQS from './components/FAQ'
import PeoplesChoice from '@/components/home/PeoplesChoice'
import ZoomComparison from './components/ZoomComparison'
import ZoomMate from './components/ZoomMate'
import ZoomServicesSlider from './components/ZoomServicesSlider'
import Plans from './components/Plans'
import HostingPlans from './components/Plans'
import { Suspense } from 'react'

export const metadata = {
    metadataBase: new URL("https://nestnepal.com/"),
    title: "Zoom Partner in Nepal | Zoom Services for Businesses - Nest Nepal",
}

export default function Page() {
    return (
        <main>
            <GradientWrapper
                gradientUrl={null}
                customGradientStyle={{
                    background: "linear-gradient(358deg, #FFF -53.78%, #FFF -20.69%, #E3E2FE -4.15%, #C7C5FD -0.84%, rgba(154, 103, 250, 0.60) 2.47%, rgba(96, 90, 210, 0.80) 15.71%, #264CAB 38.88%, #132864 62.04%, #00031D 124.57%, #00031D 277.14%)",
                    minHeight: "100vh"
                }}
                gradientClassName={"opacity-100"}
                whiteOverlay={false}
            >
                <TopHeader bgColor='' textColor='#fff' wrapperClassName="border-b border-gray-300/5" />
                <Header
                    desktopNavTextClassName="text-white"
                    desktopNavHoverClassName="hover:text-white/80"
                />
                <HeroSection />
            </GradientWrapper>
            <TrustedBy />
            <Suspense fallback={<div>Loading Plans...</div>}>
                <HostingPlans />
            </Suspense>
            <ZoomServicesSection />
            <FeatureFAQ />
            <ZoomComparison />
            <ZoomMate />
            <ZoomServicesSlider />
            {/* <GridSections /> */}
            {/* <CTA /> */}
            {/* <ZoomPlansBenefits /> */}
            <PeoplesChoice />
            <Why />
            <FAQS />
            <Footer />
        </main>
    )
}
