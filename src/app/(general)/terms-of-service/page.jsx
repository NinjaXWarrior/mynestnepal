import Hero from "./components/Hero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nest Nepal Privacy Policy: Your Data Protection Guide",
  description:
    "Nest Nepal's Privacy Policy ensures the utmost confidentiality and security of your personal information. Learn about our commitment to protecting your data.",
  keywords:
    "Privacy Policy, Data Security, Confidentiality, Personal Information, Privacy Assurance, Information Protection, Data Privacy, User Data, Privacy Commitment",
  alternates: {
    canonical: "terms-of-service/",
  },

  openGraph: {
    title: "Nest Nepal Privacy Policy: Your Data Protection Guide",
    description:
      "Nest Nepal's Privacy Policy ensures the utmost confidentiality and security of your personal information. Learn about our commitment to protecting your data.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "terms-of-service/",
  },
};

export default async function page() {
  return (
    <>
      <Hero />
    </>
  );
}
