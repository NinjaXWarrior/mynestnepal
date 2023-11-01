import AndMore from "./components/AndMore";
import BenefitsOfcloud from "./components/BenefitsOfcloud";
import FAQS from "./components/FAQS";
import Features from "./components/Features";
import LakhsOfPlugins from "./components/LakhsOfPlugins";
import LeftRight from "./components/LeftRight";
import Migrate from "./components/Migrate";
import Panel from "./components/Panel";
import PoweredByCloud from "./components/PoweredByCloud";
import WeHelpYou from "./components/WeHelpYou";
import Hero from "./components/Hero";
import AfterHero from "@/components/layout/AfterHero";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import WeLoveHelping from "@/components/reusables/WeLoveHelping.jsx";
import Comparison from "./components/Comparison";
import HostingPlans from "./components/HostingPlans";
import Search from "./components/Search";

export const metadata = {
	title: "Cloud Hosting in Nepal | Managed Cloud Host - Nest Nepal",
	keywords:
		"cloud hosting in nepal, cloud host, cheapest hosting cloud, cloud web hosting, cloud hosting nepal, cheap cloud hosting, cloud hosting nepal",
	description:
		"Get the best and fastest cloud hosting in Nepal at an affordable price from Nest Nepal. Enjoy a free domain name, SSL certification, and 99% guaranteed uptime with every purchase.",
};

export default async function page() {
	return (
		<>
			<Hero />
			<AfterHero />
			<HostingPlans />
			<WeLoveHelping />
			<Comparison />
			<Search />
			<Panel />
			<SupportAndGuidance />
			<PoweredByCloud />
			<Migrate />
			<Features />
			<BenefitsOfcloud />
			<LeftRight />
			<PeoplesChoice />
			<AndMore />
			<LakhsOfPlugins />
			<WeHelpYou />
			<FAQS />
		</>
	);
}
