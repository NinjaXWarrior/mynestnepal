import AfterHero from "@/components/layout/AfterHero";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Comparison from "./components/Comparison";
import MadeFor from "./components/MadeFor";
import BalancedLoads from "./components/BalancedLoads";
import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import Efficiency from "./components/Efficiency";
import AllConsistOf from "./components/AllConsistOf";
import BenefitsOfEcom from "./components/BenefitsOfEcom";
import LeftRight from "./components/LeftRight";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import CMS from "./components/CMS";
import FAQS from "./components/FAQS";
import Search from "./components/Search";

export const metadata = {
	title: "Buy #1 Cloud Based eCommerce Hosting in Nepal | Nest Nepal",
	keywords:
		"ecommerce hosting in nepal, enterprise hosting in nepal, high load hosting, cloud hosting nepal, scalabale hosting in nepal",
	description:
		"Get eCommerce Hosting in Nepal starting from Rs. 1099/mo with dedicated resources meant for enterprises, free domain name, scalable cloud servers & a cPanel Account.",
};

export default async function page() {
	return (
		<>
			<Hero />
			<AfterHero />
			<HostingPlans />
			<WeLoveHelping />
			<Comparison />
			<MadeFor />
			<Search />
			<BalancedLoads />
			<SupportAndGuidance />
			<Efficiency />
			<AllConsistOf />
			<BenefitsOfEcom />
			<LeftRight />
			<PeoplesChoice />
			<CMS />
			<FAQS />{" "}
		</>
	);
}
