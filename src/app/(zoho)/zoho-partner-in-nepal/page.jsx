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

// Meta title
// Zoho Partner in Nepal | CRM & Automation | Nest Nepal 

// Meta Description
// Get Zoho solutions in Nepal with expert setup, customization, and local support from Nest Nepal. Optimize your CRM, automate workflows, and scale efficiently

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Zoho Partner in Nepal | CRM & Automation | Nest Nepal",
  description:
    "Get Zoho solutions in Nepal with expert setup, customization, and local support from Nest Nepal. Optimize your CRM, automate workflows, and scale efficiently.",
}


export default function Page() {
  return (
    <main className='bg-[#FFF2E0]'>
      <GradientWrapper gradientUrl="/revamp/zoho/gradient.webp" gradientClassName="opacity-100!  blur-lg" whiteOverlay={false}>
      <TopHeader  />
      <Header />
      <ZohoHeroSection />
      </GradientWrapper>
      <TextMarquee />
      <WhyChoose />
      <FeaturedAppsSection />
      <ProductCarousel />
      <ZohoProductsSection/>
      <ZohoBenefits />
      <Why
      sectionTitle='Why go with Nest Nepal'
      sectionDescription='Nest Nepal is your one-stop solution for every business need, delivering trusted technology services, expert guidance, and 24/7 local support. '
      />
      <Footer/>
    </main>
  )
}
