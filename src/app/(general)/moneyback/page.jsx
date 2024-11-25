import Hero from "./components/Hero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nest Nepal Moneyback Policy: Hassle-Free Hosting Guarantee",
  description:
    "Discover Nest Nepal's Moneyback Policy, ensuring a risk-free hosting experience with unmatched performance and customer satisfaction.",
  keywords:
    "Privacy Policy, Data Security, Confidentiality, Personal Information, Privacy Assurance, Information Protection, Data Privacy, User Data, Privacy Commitment",
  alternates: {
    canonical: "moneyback/",
  },

  openGraph: {
    title: "Nest Nepal Moneyback Policy: Hassle-Free Hosting Guarantee",
    description:
      "Discover Nest Nepal's Moneyback Policy, ensuring a risk-free hosting experience with unmatched performance and customer satisfaction.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "moneyback/",
  },
};

export default async function page() {
  return (
    <>
      <Hero />
    </>
  );
}
