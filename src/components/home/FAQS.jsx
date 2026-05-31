import FAQ from "../reusables/FAQ";
import homeData from "@/data/home.json";

function FAQS() {
  return <FAQ menuItem={homeData.faqs} />;
}

export default FAQS;