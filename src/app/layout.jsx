"use client";

import "./globals.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "react-toastify/dist/ReactToastify.css";
import dynamic from "next/dynamic";
import NextTopLoader from "nextjs-toploader";
import { montserratfont } from "@/components/font/montserrat";

const WhoisContext = dynamic(() => import("@/context/WhoisContext"), {
  ssr: false,
});
const AdContext = dynamic(() => import("@/context/AdContext"), {
  ssr: false,
});
const NavbarMenuContext = dynamic(() => import("@/context/NavbarMenuContext"), {
  ssr: false,
});
const OfferContext = dynamic(() => import("@/context/OfferContext"), {
  ssr: false,
});

const ToastContainer = dynamic(
  () => import("react-toastify").then((mod) => mod.ToastContainer),
  { ssr: false }
);

const OfferBar = dynamic(() => import("@/components/layout/OfferBar"), {
  ssr: false,
});
const SendToTop = dynamic(() => import("@/components/layout/SendToTop"), {
  ssr: false,
});

const OfferModal = dynamic(() => import("@/components/reusables/OfferModal"), {
  ssr: false,
});

const Chatwoot = dynamic(() => import("./Chatwoot"), {
  ssr: false,
});

// const Survicate = dynamic(() => import("./Survicate"), {
//   ssr: false,
// });

// const GoogleTag = dynamic(() => import("./GoogleTag"), {
//   ssr: false,
// });

// const BingAnalytics = dynamic(() => import("./BingAnalytics"), {
//   ssr: false,
// });

// const PixelAnalytics = dynamic(() => import("./PixelAnalytics"), {
//   ssr: false,
// });
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9b06f7ef-f8a7-4341-aad6-88fdb2896f00/public"
        />

        <meta name="copyright" content="Nest Nepal" />
        <meta property="og:type" content="product" />
        <meta httpEquiv="Permissions-Policy" content="interest-cohort=()" />
      </head>
      <body className={"max-w-[100vw] overflow-x-hidden " + montserratfont}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-559CB4BC"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            strategy="afterInteractive"
          ></iframe>
        </noscript>
        <NextTopLoader
          color="#2563eb"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #2563eb,0 0 5px #2563eb"
        />
        <OfferContext>
          <OfferBar />
          <WhoisContext>
            <AdContext>
              <NavbarMenuContext>
                <main>
                  <OfferModal />
                  {children}
                </main>
              </NavbarMenuContext>
            </AdContext>
          </WhoisContext>
        </OfferContext>

        <SendToTop />
        <Chatwoot />
        {/* <Survicate />
        <GoogleTag />
        <BingAnalytics />
        <PixelAnalytics /> */}
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </body>
    </html>
  );
}
