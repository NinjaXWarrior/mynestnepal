import AdobeProducts from "./component/AdobeProducts";
import Hero from "./component/Hero";
import ImageCards from "./component/ImageCards";
import ExploreOptions from "./component/ExploreOptions";
import FAQS from "./component/FAQS";
import SEOScript from "./component/SEOScript";
import SEOSchema from "./component/SEOSchema";

import RecentBlogs from "@/components/home/RecentBlogs";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import CustomizedSolution from "../../../components/reusables/CustomizedSolution";
import TrustedBy from "@/components/home/TrustedBy";
import Why from "@/components/reusables/Why";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Adobe Products in Nepal | Trusted Adobe Partner",
  keywords:
    "adobe, adobe for teams, adobe nepal, adobe partner nepal, adobe products in nepal, adobe for teams nepal, adobe subscription nepal, adobe license provider nepal, adobe software price in nepal, adobe for mobile, best price adobe products nepal, buy adobe software in nepal, adobe nepal authorized dealer, adobe pro products nepal, adobe pro license in nepal, cloud based adobe software nepal, adobe reseller in nepal, adobe products reseller nepal, adobe distributor nepal, buy adobe photoshop in nepal, buy adobe acrobat in nepal, buy adobe premiere pro nepal, buy adobe illustrator nepal, buy adobe cc in nepal, buy adobe indesign in nepal, photoshop nepal, adobe pdf editor, adobe creative cloud nepal, photoshop license nepal, best photoshop software, adobe illustrator price nepal, illustrator software nepal, buy premiere pro license Nepal, indesign software nepal, adobe acrobat pro, adobe pdf solutions, adobe photoshop pro",
  description:
    "Looking for genuine Adobe products in Nepal at the best price? Get the best deals on Adobe Photoshop, Acrobat, Creative Cloud and more with Nest Nepal.",
  alternates: {
    canonical: "adobe/",
  },

  openGraph: {
    title: "Buy Adobe Products in Nepal | Trusted Adobe Partner",
    description:
      "Looking for genuine Adobe products in Nepal at the best price? Get the best deals on Adobe Photoshop, Acrobat, Creative Cloud and more with Nest Nepal.",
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
      <RecentBlogs hiddenTitle={true} />
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
}

export default page;
