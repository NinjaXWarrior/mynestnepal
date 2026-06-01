import FAQ from "@/components/reusables/FAQ";
import homeData from "@/data/home.json";

function FAQS() {
  return <FAQ menuItem={homeData.faqs} />;
}

export default FAQS;