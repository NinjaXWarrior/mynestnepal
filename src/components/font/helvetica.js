import localFont from "next/font/local";

export const helvetica = localFont({
  src: [
    // Hairline - 100
    {
      path: "../../../public/fonts/HelveticaNowDisplay-Hairline.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../../public/fonts/HelveticaNowDisplay-HairlineI.woff2",
      weight: "100",
      style: "italic",
    },
    // Thin - 200
    {
      path: "../../../public/fonts/HelveticaNowDisplay-Thin.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../../public/fonts/HelveticaNowDisplay-ThinIta.woff2",
      weight: "200",
      style: "italic",
    },
    // Extra Light - 250
    {
      path: "../../../public/fonts/HelveticaNowDisplay-ExtLt.woff2",
      weight: "250",
      style: "normal",
    },
    {
      path: "../../../public/fonts/HelveticaNowDisplay-ExtLtIta.woff2",
      weight: "250",
      style: "italic",
    },
    // Light - 300
    {
      path: "../../../public/fonts/HelveticaNowDisplay-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../../public/fonts/HelveticaNowDisplay-LightIta.woff2",
      weight: "300",
      style: "italic",
    },
    // Regular - 400
    {
      path: "../../../public/fonts/HelveticaNowDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/HelveticaNowDisplay-RegIta.woff2",
      weight: "400",
      style: "italic",
    },
    // Medium - 500
    {
      path: "../../../public/fonts/HelveticaNowDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/HelveticaNowDisplay-MedIta.woff2",
      weight: "500",
      style: "italic",
    },
    // Bold - 700
    {
      path: "../../../public/fonts/HelveticaNowDisplay-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../../public/fonts/HelveticaNowDisplay-BoldIta.woff2",
      weight: "700",
      style: "italic",
    },
    // Extra Bold - 800
    {
      path: "../../../public/fonts/HelveticaNowDisplay-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../../public/fonts/HelveticaNowDisplay-ExtBdIta.woff2",
      weight: "800",
      style: "italic",
    },
    // Black - 900
    {
      path: "../../../public/fonts/HelveticaNowDisplay-Black.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../../public/fonts/HelveticaNowDisplay-BlackIta.woff2",
      weight: "900",
      style: "italic",
    },
    // Extra Black - 950
    {
      path: "../../../public/fonts/HelveticaNowDisplay-ExtBlk.woff2",
      weight: "950",
      style: "normal",
    },
    {
      path: "../../../public/fonts/HelveticaNowDisplay-ExtBlkIta.woff2",
      weight: "950",
      style: "italic",
    },
  ],
  variable: "--font-helvetica",
  fallback: ["system-ui", "sans-serif"],
  display: "swap",
});
