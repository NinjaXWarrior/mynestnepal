import GradientWrapper from '@/app/(microsoft)/microsoft-office-365/components/GradientWrapper'
import TopHeader from '@/components/TopHeader'
import Footer from '@/components/layout/footer'
import Header from '@/components/layout/header/Header'
import Why from '@/components/reusables/Why'
import ProductCarousel from './components/Carousel'
import ZohoHeroSection from './components/Hero'
import TextMarquee from './components/TextMarquee'
import WhyChoose from './components/WhyChoose'
import ZohoBenefits from './components/ZohoBenefits'
import FeaturedAppsSection from './components/ZohoFeatures'
import ZohoProductsSection from './components/ZohoParters'

export default function Page() {
  return (
    <main className='bg-[#FFF2E0]'>
      <GradientWrapper gradientUrl="/revamp/zoho/gradient.webp" gradientClassName="opacity-100!  blur-lg" whiteOverlay={false}>
      <TopHeader bgColor='bg' textColor='#000' wrapperClassName="border-b border-gray-300/50" />
      <Header />
      <ZohoHeroSection />
      </GradientWrapper>
      <TextMarquee />
      <WhyChoose />
      <FeaturedAppsSection />
      <ProductCarousel />
      <ZohoProductsSection/>
      <ZohoBenefits />
      <Why/>
      <Footer/>
    </main>
  )
}
