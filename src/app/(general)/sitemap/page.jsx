import Links from "./Links";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Sitemap",
  description: "",

  openGraph: {
    title: "Sitemap",
    description: "",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <Links />
    </>
  );
}
