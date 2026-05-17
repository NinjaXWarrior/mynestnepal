import "./_components/ads.css";
import Brand from "./_components/sections/Brand";
import Contact from "./_components/sections/contact";
import Faq from "./_components/sections/Faq";
import Footer from "./_components/sections/Footer";
import Header from "./_components/sections/Header";
import HeroSection from "./_components/sections/HeroSection";
import Platform from "./_components/sections/Platform";
import Pricing from "./_components/sections/Pricing";
import Sales from "./_components/sections/Sales";
import Solution from "./_components/sections/Solution";


export default function Home() {
  return (
    <>
      <Header/>
      <HeroSection/>
      {/* <Testimonals/> */}
      <Pricing/>
      <Platform/>
      <Solution/>
      <Brand/>
      <Faq/>
      <Contact />
      <Sales/>
      <Footer />
    </>
  )
}