import AdobeProducts from "./component/AdobeProducts";
import Hero from "./component/Hero";
import ImageCards from "./component/ImageCards";
import ExploreOptions from "./component/ExploreOptions";
import FAQS from "./component/FAQS";
import SEOScript from "./component/SEOScript";
import SEOSchema from "./component/SEOSchema";

import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import CustomizedSolution from "../../../components/reusables/CustomizedSolution";
import TrustedBy from "@/components/home/TrustedBy";
import Why from "@/components/reusables/Why";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Adobe Products in Nepal | Authorized Adobe Partner ",
  keywords:
    "adobe, photoshop, premiere pro, adobe acrobat, illustrator, indesign, creative cloud, adobe nepal, adobe license, adobe software, nest nepal adobe, nest nepal adobe partner, nest nepal adobe reseller, adobe creative cloud nepal, adobe products kathmandu, adobe partner kathmandu, adobe software discounts nepal, adobe creative cloud for teams nepal, buy adobe photoshop in nepal, best price adobe products nepal, adobe software price in nepal, adobe for teams price in nepal, photoshop software license nepal, adobe pdf editor for businesses in nepal, buy adobe premiere pro license nepal, adobe software discounts for students nepal, adobe reseller price list, adobe how to buy, adobe nepal price, adobe nepal download, adobe creative cloud price, adobe creative cloud windows, adobe creative cloud mac download, adobe creative cloud student, adobe creative cloud 64 bit, adobe creative cloud download for pc, buy photoshop in nepal, latest photoshop download, adobe photoshop price, adobe photoshop cc license key​, adobe photoshop cs download, alternatives to adobe photoshop, adobe photoshop cc download link​adobe photoshop cc activation code, adobe premiere pro free​, adobe premiere pro latest version, download adobe premiere pro, video editing adobe premiere pro, adobe premiere pro price in nepal, adobe acrobat reader,  adobe acrobat pro, adobe acrobat cc download, adobe acrobat activation code, adobe acrobat dc serial key, adobe acrobat license key, adobe acrobat pdf reader, adobe illustrator cc, adobe illustrator for windows, adobe illustrator price, adobe illustrator new version, adobe illustrator design, adobe illustrator cloud, adobe illustrator portable, download adobe indesign, latest adobe indesign, adobe indesign portable​, adobe indesign price, activate adobe acrobat dc offline, adobe acrobat professional authorization code",
  description:
    "Get genuine Adobe software licenses in Nepal from Nest Nepal. Buy Photoshop, Illustrator, Premiere Pro, & more at the best deals with local support & expertise.Get 100% genuine Adobe software licenses in Nepal from Nest Nepal. Buy Photoshop, Creative Cloud & more with local support, instant delivery, and expert guidance.",
  alternates: {
    canonical: "adobe/",
  },

  openGraph: {
    title: "Buy Adobe Products in Nepal | Authorized Adobe Partner",
    description:
      "Get genuine Adobe software licenses in Nepal from Nest Nepal. Buy Photoshop, Illustrator, Premiere Pro, & more at the best deals with local support & expertise.Get 100% genuine Adobe software licenses in Nepal from Nest Nepal. Buy Photoshop, Creative Cloud & more with local support, instant delivery, and expert guidance.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "adobe/",
  },
};

function page() {
  return (
    <div>
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <TrustedBy />
      <AdobeProducts />
      <CustomizedSolution />
      <ExploreOptions />
      <ImageCards />
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
}

export default page;
