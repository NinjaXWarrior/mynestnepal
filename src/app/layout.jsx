import Header from "@/components/layout/header/Header";
import "./globals.css";
import { Poppins } from "next/font/google";
import "bootstrap-icons/font/bootstrap-icons.css";
import Search from "@/components/layout/header/Search";
import Footer from "@/components/layout/footer";
import StartJourney from "@/components/StartJourney";
import Testimonials from "@/components/Testimonials";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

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
      <body
        style={{ fontFamily: "'Montserrat', sans-serif" }}
        className="max-w-[100vw] overflow-x-hidden"
      >
        <Header />

        <main className="mt-[85px]">
          {children}
          <StartJourney />
          <Testimonials />
        </main>
        <Footer />
        {/* <script src="../js/index.js"></script>
				<script src="https://unpkg.com/swiper/swiper-bundle.min.js"></script>
				<script
					src="https://kit.fontawesome.com/d175ec5f92.js"
					crossorigin="anonymous"
				></script>
				<script
					is:inline
					src="https://cdnjs.cloudflare.com/ajax/libs/flowbite/1.6.5/flowbite.min.js"
				></script> */}
      </body>
    </html>
  );
}
