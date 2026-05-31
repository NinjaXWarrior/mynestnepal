import localFont from "next/font/local";

export const helvetica = localFont({
  src: [
    {
      path: "../../../public/ads/fonts/helveticaneue-light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../../public/ads/fonts/helveticaneue-light.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../../public/ads/fonts/HelveticaNowDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/ads/fonts/HelveticaNowDisplay-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/ads/fonts/helveticaneue-medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/ads/fonts/helveticaneue-medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/ads/fonts/HelveticaNowDisplay-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../../public/ads/fonts/HelveticaNowDisplay-Bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-helvetica",
  fallback: ["system-ui", "sans-serif"],
});
