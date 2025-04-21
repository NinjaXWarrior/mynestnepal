import React from 'react'
import Hero from './components/Hero'
import Services from './components/Services'
import AccessResources from './components/AccessResources'
import GoogleCloudServices from './components/GoogleCloudServices'
import Benefits from "./components/Benefits"
import OtherServices from './components/OtherServices'
import Testimonials from '@/components/home/Testimonials'
import FAQS from './components/FAQS'
import Header from '@/components/layout/header/Header'
import Footer from '@/components/layout/footer'
import Workspace from './components/Workspace'
import EmpowerTeam from './components/EmpowerTeam'
import WhyGoogle from './components/WhyGoogle'


export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Certified Google Cloud Partner in Nepal | Nest Nepal",
  keywords:
    "google cloud, gcp nepal, gsuite in nepal, google workspace reseller nepal, nest nepal google partner, google cloud partner, google cloud services, google cloud solutions, google cloud reseller, google cloud consultant, google cloud certified partner, google cloud migration nepal, google cloud partner kathmandu, gcp pricing, nest nepal cloud subscription, gcp cloud storage, google cloud console, google cloud platform, google cloud storage, google cloud billing, google cloud hosting, google cloud 1tb price, google cloud networking, google cloud hosting wordpress, google cloud server pricing, google developer console cloud, google cloud cpanel hosting, google cloud console in nepal, google cloud platform in nepal, google cloud hosting in nepal, google cloud services in nepal, google cloud platform for business, google cloud company in nepal, google cloud nest nepal pricing, google cloud big data nepal​, google cloud devops nepal",
  description:
    "Nepal’s trusted Google Cloud Consultant – Get expert cloud hosting, migration, and platform to power and grow your business with Nest Nepal. Contact us today.",
  alternates: {
    canonical: "google-partner-in-nepal/",
  },

  openGraph: {
    title: "Certified Google Cloud Partner in Nepal | Nest Nepal",
    description:
      "Nepal’s trusted Google Cloud Consultant – Get expert cloud hosting, migration, and platform to power and grow your business with Nest Nepal. Contact us today.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "google-partner-in-nepal/",
  },
};

const page = () => {
  return (
    <div>
      <Header />
        <Hero />
        <Services />
        <AccessResources />
        <GoogleCloudServices />
        <Benefits />
        {/* <OtherServices /> */}
        <WhyGoogle />
        <Workspace />
        <EmpowerTeam />
        <Testimonials />
        <FAQS />
        <Footer />

    </div>
  )
}

export default page