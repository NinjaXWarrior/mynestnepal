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
import Why from '@/components/reusables/Why'
import Functionality from './components/Functionality'
import SEOSchema from './components/SEOSchema'


export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Google Partner in Nepal | Buy Google Workspace & GCP Service",
  keywords:
    "google partner nepal, google cloud, google workspace in nepal, gsuite in nepal, gsuite sign up, gsuites pricing, login gsuite,​ google workspace reseller nepal, buy google workspace in nepal, nest nepal google partner, google cloud partner, gcp nepal, google cloud services, google cloud solutions, google cloud reseller, google cloud consultant, google cloud certified partner, google cloud migration nepal, google cloud partner kathmandu, gcp pricing, gcp cloud storage, google cloud console, google cloud platform, google cloud storage, google cloud billing, google cloud hosting, google cloud 1tb price, google cloud networking, google cloud hosting wordpress, google cloud server pricing, google developer console cloud, google cloud cpanel hosting, google cloud console in nepal, google cloud platform in nepal, google cloud hosting in nepal, google cloud services in nepal, google cloud platform for business, google cloud company in nepal, authorized gsuite reseller in nepal, authorized google workspace reseller in nepal",
  description:
    "As an authorized Google Partner in Nepal, Nest Nepal delivers tailored Google Cloud solutions—Workspace setup, Console services, migration & 24/7 expert support.",
  alternates: {
    canonical: "google-partner-in-nepal/",
  },

  openGraph: {
    title: "Google Partner in Nepal | Buy Google Workspace & GCP Service",
    description:
      "As an authorized Google Partner in Nepal, Nest Nepal delivers tailored Google Cloud solutions—Workspace setup, Console services, migration & 24/7 expert support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "google-partner-in-nepal/",
  },
};

const page = () => {
  return (
    <div>
      <Header />
      <SEOSchema />
      <Hero />
      <Services />
      <AccessResources />
      <GoogleCloudServices />
      <Functionality />
      {/* <Benefits /> */}
      {/* <OtherServices /> */}
      <WhyGoogle />
      <Workspace />
      <EmpowerTeam />
      <Testimonials />
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
}

export default page