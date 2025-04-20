import Banners from "./components/Banners";
import Details from "./components/Details";
import Hero from "./components/Hero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nest Nepal Affiliate Resources | Nest Nepal Affiliates",
  description:
    "There are over 100 Nest Nepal affiliate resources to choose from, including banners and text links, based on the product you choose.",

  openGraph: {
    title: "Nest Nepal Affiliate Resources | Nest Nepal Affiliates",
    description:
      "There are over 100 Nest Nepal affiliate resources to choose from, including banners and text links, based on the product you choose.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <Hero />
      <Banners />
      <Details />
    </>
  );
}
