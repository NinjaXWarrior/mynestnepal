import Hero from "./components/Hero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nest Nepal Terms of Service: Website Use Guidelines",
  description:
    "Read Nest Nepal's Terms of Service to understand the guidelines for using our reliable hosting services with unlimited NVMe SSD and 24/7 support",
  keywords:
    "Privacy Policy, Data Security, Confidentiality, Personal Information, Privacy Assurance, Information Protection, Data Privacy, User Data, Privacy Commitment",
  alternates: {
    canonical: "terms-of-service/",
  },

  openGraph: {
    title: "Nest Nepal Terms of Service: Website Use Guidelines",
    description:
      "Read Nest Nepal's Terms of Service to understand the guidelines for using our reliable hosting services with unlimited NVMe SSD and 24/7 support",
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
