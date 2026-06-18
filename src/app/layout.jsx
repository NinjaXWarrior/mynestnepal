import "react-toastify/dist/ReactToastify.css";
import "./globals.css";

import LenisScrollProvider from "@/components/LenisWrapper";
import { helvetica } from "@/components/font/helvetica";
import Footer from "@/components/layout/footer";
import AdContext from "@/context/AdContext";
import NavbarMenuContext from "@/context/NavbarMenuContext";
import WhoisContext from "@/context/WhoisContext";
import Script from "next/script";
import ClientProviders from "./ClientProviders";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        
        <link
          rel="preload"
          href="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9b06f7ef-f8a7-4341-aad6-88fdb2896f00/public"
          as="image"
        />
        <link
          rel="icon"
          href="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9b06f7ef-f8a7-4341-aad6-88fdb2896f00/public"
        />



        <meta
          name="google-site-verification"
          content="fyy-Q5nFi4vffavC6Se_8Ugt7ycRfMLuByHf1xqklZ0"
        />
        <meta name="copyright" content="Nest Nepal" />
        <meta property="og:type" content="product" />
        <meta httpEquiv="Permissions-Policy" content="interest-cohort=()" />
      </head>

      <body
        className={`max-w-[100vw]  ${helvetica.className}`}
      >
        {process.env.NODE_ENV === "production" && (
          <Script
            id="gtm-script"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','GTM-TSCDK9NH');
              `,
            }}
          />
        )}


        <Script type="text/javascript"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
           (function(c,l,a,r,i,t,y){
            c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) };
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "wbv9bzy7o4");
          `
          }}
        >

        </Script>

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-559CB4BC"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* App Providers */}
        <LenisScrollProvider>
        {/* <OfferContext> */}
          {/* <OfferBar /> */}
          <WhoisContext>
            <AdContext>
              <NavbarMenuContext>
                <ClientProviders />
                <main>
                  {children}
                  <Footer />
               </main>           
                  </NavbarMenuContext>
            </AdContext>
          </WhoisContext>
        {/* </OfferContext> */}
        </LenisScrollProvider>
      </body>
    </html>
  );
}
