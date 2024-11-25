import Hero from "./components/Hero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nest Nepal Refund Policy: Your Hosting Refunds Explained",
  description:
    "Learn about our Refund Policy at Nest Nepal, designed to give you confidence in choosing our best-in-class hosting solutions.",
  keywords:
    "Privacy Policy, Data Security, Confidentiality, Personal Information, Privacy Assurance, Information Protection, Data Privacy, User Data, Privacy Commitment",
  alternates: {
    canonical: "refund-policy/",
  },

  openGraph: {
    title: "Nest Nepal Refund Policy: Your Hosting Refunds Explained",
    description:
      "Learn about our Refund Policy at Nest Nepal, designed to give you confidence in choosing our best-in-class hosting solutions.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "refund-policy/",
  },
};

export default async function page() {
  return (
    <>
      <Hero />
    </>
  );
}
