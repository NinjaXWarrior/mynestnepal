import GradientWrapper from '@/app/(microsoft)/microsoft-office-365/components/GradientWrapper';
import Header from '@/components/layout/header/Header';
import OtherPartners from '@/components/reusables/OtherPartners';
import Why from '@/components/reusables/Why';
import TopHeader from '@/components/TopHeader';
import AWSProduct from './components/AWSProduct';
import Hero from './components/Hero';
import AWSPartnerSection from './components/HowBecamePartner';
import TextMarquee from './components/TextMarquee';
import WhyChoose from './components/WhyChoose';
import AWSFeatures from './components/AWSFeatures';

export const metadata = {
  title: "AWS Partner in Nepal - Cloud Solutions & Local Support | Nest Nepal",
  description:
    "Nest Nepal is an AWS Partner in Nepal, offering cloud migration, managed services, and local support. Scale your business with secure, reliable AWS solutions.",
};
const page = () => {
  return (
    <main className='bg-[#FFEFE2]'>

        <TopHeader bgColor='linear-gradient(90deg, #FFEDD3 -41.6%, #ED963B 103.58%)' textColor='#323232'/>
        <Header />
        <Hero />
        <TextMarquee />
        <AWSFeatures />
        <AWSPartnerSection />
        <AWSProduct />
        <Why />
        <OtherPartners />


    </main>
  );
}

export default page
