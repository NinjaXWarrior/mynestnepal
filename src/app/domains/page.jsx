import BusinessProtection from "./components/BusinessProtection";
import ChooseAnyName from "./components/ChooseAnyName";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import IdProtection from "./components/IdProtection";
import Pricing from "./components/Pricing";
import RegisterAndMakePresence from "./components/RegisterAndMakePresence";
import RegistrationInNepal from "./components/RegistrationInNepal";
import SEOSchema from "./components/SEOSchema";
import WhatAreAvilable from "./components/WhatAreAvilable";
import WhatDoYoutGet from "./components/WhatDoYoutGet";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Domain Registration in Nepal | Buy Domains | Nest Nepal",
  keywords:
    "register a domain, domain registration in nepal, domain registration, domain register, cheap domain registrar, domain in nepal",
  description:
    "Domain Registration in Nepal now becomes easy at Nepal's best web hosting and Domain Registration Company. Get your Domain registration service today at Nest Nepal.",

  openGraph: {
    title: "Domain Registration in Nepal | Buy Domains | Nest Nepal",
    description:
      "Domain Registration in Nepal now becomes easy at Nepal's best web hosting and Domain Registration Company. Get your Domain registration service today at Nest Nepal.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <SEOSchema />
      <Hero />
      <Pricing />
      <ChooseAnyName />
      <RegistrationInNepal />
      <RegisterAndMakePresence />
      <WhatAreAvilable />
      <WhatDoYoutGet />
      <BusinessProtection />
      <IdProtection />
      <FAQS />
    </>
  );
}
