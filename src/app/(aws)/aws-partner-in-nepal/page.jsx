import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header/Header';
import Why from '@/components/reusables/Why';
import AWSFeatures from './components/AWSFeatures';
import AWSProduct from './components/AWSProduct';
import Hero from './components/Hero';
import TextMarquee from './components/TextMarquee';
import WhyChoose from './components/WhyChoose';
import Workspace from './components/Workspace';
import TopHeader from '@/components/TopHeader';
import AWSManagedServices from './components/AWSManagedServices';
import Functionality from './components/Functionality';
import OtherPartners from '@/components/reusables/OtherPartners';
import GradientWrapper from '@/app/(microsoft)/microsoft-office-365/components/GradientWrapper';
import GradientWrapper from '@/app/(microsoft)/microsoft-office-365/components/GradientWrapper';

export const metadata = {
  title: "AWS Partner in Nepal - Cloud Solutions & Local Support | Nest Nepal",
  description:
    "Nest Nepal is an AWS Partner in Nepal, offering cloud migration, managed services, and local support. Scale your business with secure, reliable AWS solutions.",
};
const page = () => {
  return (
    <>

      <GradientWrapper gradientUrl="/revamp/aws/bg.jpg" gradientClassName="opacity-50!">
        <TopHeader />

        <Header />
        <Hero />
        <TextMarquee />
        <WhyChoose />
        <AWSManagedServices />
        <Functionality />
        <Workspace />
        <AWSProduct />
        <AWSFeatures />
        <Why />
        <OtherPartners />
        <Footer />
      </GradientWrapper>
    </>
  );
}

export default page
