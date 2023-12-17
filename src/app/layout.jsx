import Header from "@/components/layout/header/Header";
import "./globals.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Footer from "@/components/layout/footer";
import StartJourney from "@/components/StartJourney";
import Testimonials from "@/components/Testimonials";
import { montserratfont } from "@/components/font/montserrat";
import NextTopLoader from "nextjs-toploader";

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
      </head>
      <body className={"max-w-[100vw] overflow-x-hidden " + montserratfont}>
        <NextTopLoader
          color="#3366CC"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #3366CC,0 0 5px #3366CC"
        />
        <Header />

        <main>
          {children}
          <StartJourney />
          <Testimonials />
        </main>
        <Footer />
      </body>
    </html>
  );
}
