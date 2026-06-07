import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header/Header';
import Why from '@/components/reusables/Why';
import AWSFeatures from './components/AWSFeatures';
import AWSProduct from './components/AWSProduct';
import FAQS from './components/FAQ';
import Functionality from './components/Functionality';
import Hero from './components/Hero';
import TextMarquee from './components/TextMarquee';
import WhatAreAWS from './components/WhatAreAWS';
import WhyChoose from './components/WhyChoose';
import Workspace from './components/Workspace';
import AWSAnimatedRadar from './components/AWSAnimatedRadar';

export const metadata = {
  title: "AWS Partner in Nepal - Cloud Solutions & Local Support | Nest Nepal",
  description:
    "Nest Nepal is an AWS Partner in Nepal, offering cloud migration, managed services, and local support. Scale your business with secure, reliable AWS solutions.",
};
const page = () => {
  return (
    <div>
      <Header />
      <Hero />
      <TextMarquee />
      <WhyChoose />
      <WhatAreAWS />
      <Functionality />
      <Workspace />
      <AWSProduct />
      <AWSFeatures />
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
}

export default page
