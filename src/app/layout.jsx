"use client";

import Header from "@/components/layout/header/Header";
import "./globals.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Footer from "@/components/layout/footer";
import StartJourney from "@/components/StartJourney";
import Testimonials from "@/components/Testimonials";
import { montserratfont } from "@/components/font/montserrat";
import NextTopLoader from "nextjs-toploader";
import dynamic from "next/dynamic";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SendToTop from "@/components/layout/SendToTop";
import WhoisContext from "@/context/WhoisContext";
import AdContext from "@/context/AdContext";
import { usePathname } from "next/navigation";
import NavbarMenuContext from "@/context/NavbarMenuContext";
import OfferBar from "@/components/layout/OfferBar";
// import SendToTopOffer from "@/components/layout/SendToTopOffer";
import OfferContext from "@/context/OfferContext";
import OfferModal from "@/components/reusables/OfferModal";
import BusinessModal from "./(business)/business/components/BusinessModal";
import Notice from "@/components/reusables/Notice";

const Chatwoot = dynamic(() => import("./Chatwoot"), {
  ssr: false,
});

const Survicate = dynamic(() => import("./Survicate"), {
  ssr: false,
});

const GoogleTag = dynamic(() => import("./GoogleTag"), {
  ssr: false,
});

const BingAnalytics = dynamic(() => import("./BingAnalytics"), {
  ssr: false,
});

const PixelAnalytics = dynamic(() => import("./PixelAnalytics"), {
  ssr: false,
});
export default function RootLayout({ children }) {
  const pathname = usePathname();

  return (
    <html lang="en">
      <head>
        <GoogleTag />
        <BingAnalytics />
        <PixelAnalytics />
        <link
          rel="icon"
          href="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9b06f7ef-f8a7-4341-aad6-88fdb2896f00/public"
        />
        <meta name="copyright" content="Nest Nepal" />
        <meta property="og:type" content="product" />
        <meta http-equiv="Permissions-Policy" content="interest-cohort=()" />
        <Survicate />
      </head>
      <body className={"max-w-[100vw] overflow-x-hidden " + montserratfont}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-559CB4BC"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <NextTopLoader
          color="#F58400"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #F58400,0 0 5px #F58400"
        />
        <OfferContext>
       <Notice/>
          <OfferBar />
          {/* {pathname != "/terms-of-service/" &&
            pathname != "/privacy-policy/" &&
            pathname != "/refund-policy/" &&
            pathname != "/moneyback/" &&
            pathname != "/affiliate-terms/" &&
            pathname != "/career/" &&
            pathname != "/contact/" && <Header />} */}

          <WhoisContext>
            <AdContext>
              <NavbarMenuContext>
                <main>
                  {/* <BusinessModal /> */}
                  <OfferModal />
                  {children}
                  {/* <StartJourney /> */}
                  {/* <Testimonials /> */}
                </main>
              </NavbarMenuContext>
            </AdContext>
          </WhoisContext>
          {/* <Footer /> */}
        </OfferContext>

        {/* <SendToTopOffer /> */}
        <SendToTop />
        <Chatwoot />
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
