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
import SEOSchema from './components/SEOSchema'

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "CRM in Nepal | Sales & Business Automation with Nest Nepal",
  keywords:
    "crm in nepal, nest nepal crm, nest nepal zoho support, crm esewa com np, crm for business in nepal, zoho crm, bigin zoho, crm software, crm business, crm automation, crm dashboard, crm partners, crm platform, crm products, crm marketing, crm support, crm software company, online crm, crm for startups, crm price, ecommerce crm, b2b crm, crm and sales, crm billing software, crm business solutions, retail crm, collaborative crm, zoho crm administrator, zoho crm login, zoho crm pricing, zoho crm support, bigin crm, zoho bigin pricing, zoho authorized partners, zoho consulting partner, customer relationship management system, customer complaint management system, lead management system features​, marketing automation workflow​, workflow automation platform, business process management system, crm software for small business, crm for retail stores, saas sales crm, sales pipeline crm, sales management crm, local zoho support in nepal, zoho partner kathmandu",
  description:
    "Get expert CRM services in Nepal - Easily scalable plans to automate sales, manage leads, & foster customer relations, tailored to your business from Nest Nepal.",
  alternates: {
    canonical: "crm-in-nepal/",
  },

  openGraph: {
    title: "CRM in Nepal | Sales & Business Automation with Nest Nepal",
    description:
      "Get expert CRM services in Nepal - Easily scalable plans to automate sales, manage leads, & foster customer relations, tailored to your business from Nest Nepal.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "crm-in-nepal/",
  },
};

const page = () => {
  return (
    <div>
      <Header />
      <SEOSchema />
      <Hero />
      {/* <ZohoMail /> */}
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