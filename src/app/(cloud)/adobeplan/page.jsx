import Hero from './component/hero'
import Plan from './component/plan'
import Features from './component/features'
import Blogs from './component/blogs'
import Workspace from './component/workspace'
import Adobe from './component/adobeproduct'
import Explore from './component/explore'
import Product from './component/adobeproduct'
import Chat from './component/chat'
import Guarantee from './component/guarantee'
import Why from './component/why'
import FAQ from './component/faq'
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
function page() {
  return (
    <div>
       <Header />
        <Hero/>
        <Product/>
        <Chat/>
        <Explore/>
        <Guarantee/>
        <Workspace/>
        {/* <Features/> */}
        {/* <Plan/> */}
        {/* <Workspace/> */}
        <Blogs/>
        <Why/>
        <FAQ/>
        {/* <Adobe/> */}
        <Footer />


    </div>
  )
}

export default page