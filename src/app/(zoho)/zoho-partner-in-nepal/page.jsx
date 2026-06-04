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
      sectionTitle=' Build Your Digital Future '
      sectionDescription='We don’t just provide premium software, we are your long-term partner in implementation, support and growth. Our team ensures a hassle-free installation, reliable support, and ongoing optimization personalized to your business needs in Nepal.'
      />
      <Footer/>
    </main>
  )
}
