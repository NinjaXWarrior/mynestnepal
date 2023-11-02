import AfterHero from "./components/AfterHero";
import Hero from "./components/Hero";
import Map from "./components/Map";
import Social from "./components/Social";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Contact Us - Nest Nepal | Top Nepal Web Hosting",
  description:
    "Get in touch with Nest Nepal's expert team through our contact page. Reach out for inquiries, support, or information about the best web hosting services in Nepal.",
  keywords:
    "Contact Nest Nepal, web hosting support, inquiry, customer service, Nepal hosting company, contact information",

  openGraph: {
    title: "Contact Us - Nest Nepal | Top Nepal Web Hosting",
    description:
      "Get in touch with Nest Nepal's expert team through our contact page. Reach out for inquiries, support, or information about the best web hosting services in Nepal.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <Hero />
      <AfterHero />
      <Social />
      <Map />
    </>
  );
}
