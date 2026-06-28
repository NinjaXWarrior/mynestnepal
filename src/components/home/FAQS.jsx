import FAQ from "../reusables/FAQ";
import homeData from "@/data/home.json";

function FAQS() {
  return <FAQ containerClass="lg:pt-0! lg:mt-0! pt-16! pb-12!" menuItem={homeData.faqs} />
}

export default FAQS;