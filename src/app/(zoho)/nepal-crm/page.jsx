import React from 'react'
import Hero from './components/Hero'
import ZohoMail from './components/ZohoMail'
import Header from '@/components/layout/header/Header'
import UltimateSolution from './components/UltimateSolution'
import TrustedCrm from './components/TrustedCrm'
import BenefitCrm from './components/BenefitCrm'
import FAQS from './components/FAQS'
import Footer from '@/components/layout/footer'
import TrustedBy from '@/components/home/TrustedBy'

const page = () => {
  return (
    <div>
      <Header />
      <Hero />
      <ZohoMail />
      <TrustedBy />
      <UltimateSolution />
      <BenefitCrm />
      <TrustedCrm />
      <FAQS />
      <Footer />
    </div>
  );
}

export default page