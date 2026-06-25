import PeoplesChoice from '@/components/home/PeoplesChoice'
import TrustedBy from '@/components/home/TrustedBy'
import Header from '@/components/layout/header/Header'
import WhyPromote from './components/Affiliate'
import FAQ from './components/FAQS'
import Hero from './components/Hero'
import SEOSchema from './components/SEOSchema'
import StepsSection from './components/StepsSection'
import Workspace from './components/Workspace'
import TopHeader from '@/components/TopHeader'
import Why from '@/components/reusables/Why'
import NestAffiliateSection from './components/ForWho'
import AffiliateMarketingSection from './components/AffiliateMarketing'
import AffiliateAssets from './components/AffiliateSection'

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Affiliate Marketing in Nepal | Earn with Nest Nepal Referral ",
  keywords:
    "affiliate marketing in nepal, affiliate marketing sites in nepal, best affiliate programs in nepal, nest nepal affiliate program, nest nepal referral program, nest nepal refer, referral program in nepal, nest nepal payout methods​, refersion affiliate marketing, affiliate marketing networks list, amazon affiliate marketing, affiliate marketing website template, online affiliate marketing, affiliate marketing daraz, amazon affiliate marketing, web hosting, free web hosting, cheap web hosting, reseller hosting, cpanel hosting, cloud web hosting, domain hosting, free domain hosting, best wordpress hosting, daraz affiliate marketing sign up, start affiliate marketing free, nepal web hosting commission, earn money with nest nepal, web hosting affiliate earnings nepal, affordable web hosting services, cheap shared hosting plans, vps hosting for high traffic websites, become an affiliate marketer, best web hosting for affiliate marketing websites, profitable niche for affiliate marketing, best blogging platform for affiliate marketing.",
  description:
    "Start earning with the Nest Nepal Affiliate Program. Share your link, refer customers, and get 10% commission! Ideal for Nepali creators to make an easy income.",
  alternates: {
    canonical: "affiliates/",
  },

  openGraph: {
    title: "Affiliate Marketing in Nepal | Earn with Nest Nepal Referral ",
    description:
      "Start earning with the Nest Nepal Affiliate Program. Share your link, refer customers, and get 10% commission! Ideal for Nepali creators to make an easy income.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "affiliates/",
  },
};

const page = () => {
  return (
    <div>
      <TopHeader/>
      <Header />
      <SEOSchema />
      <Hero />
      <TrustedBy />
      <StepsSection />
      {/* <WhyPromote />
      <Workspace /> */}
      <AffiliateMarketingSection/>
      <NestAffiliateSection/>
      <AffiliateAssets />
      <PeoplesChoice trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQ containerClass={"mt-0! pt-0!"} />
      
    </div>
  )
}

export default page