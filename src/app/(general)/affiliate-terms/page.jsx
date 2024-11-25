import Hero from "./components/Hero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nest Nepal Affiliate Terms: Partner Program Agreement",
  description:
    "Join Nest Nepal's Affiliate Program—review our terms to start earning by promoting our exceptional hosting plans.",
  keywords:
    "Privacy Policy, Data Security, Confidentiality, Personal Information, Privacy Assurance, Information Protection, Data Privacy, User Data, Privacy Commitment",
  alternates: {
    canonical: "affiliate-terms/",
  },

  openGraph: {
    title: "Nest Nepal Affiliate Terms: Partner Program Agreement",
    description:
      "Join Nest Nepal's Affiliate Program—review our terms to start earning by promoting our exceptional hosting plans.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "affiliate-terms/",
  },
};

export default async function page() {
  return (
    <>
      <Hero />
    </>
  );
}
