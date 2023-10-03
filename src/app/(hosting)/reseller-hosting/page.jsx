import AfterHero from "@/components/layout/AfterHero";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Comparision from "./components/Comparision";
import ResHost from "./components/ResHost";
import SupportAndAssitance from "./components/SupportAndAssitance";
import EasySetup from "./components/EasySetup";
import BestResellerHostingProvider from "./components/BestResellerHostingProvider";
import Include from "./components/Include";
import BenefitsOfReseller from "./components/BenefitsOfReseller";
import LeftRight from "./components/LeftRight";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import CMS from "./components/CMS";
import CreateAWebsite from "./components/CreateAWebsite";
import FAQS from "./components/FAQS";

export const metadata = {
	title: "Buy Reseller Hosting in Nepal | cPanel Reseller | Nest Nepal",
	keywords:
		"reseller hosting nepal, whm cpanel, reseller hosting in nepal, cloud reseller hosting, reseller web hosting",
	description:
		"Get best reseller hosting in Nepal with free and unlimited cPanel/WHM. Nest Nepal provides unlimited Reseller hosting Services in Nepal with super fast nvme-SSD & a free Domain name.",
};

export default async function page() {
	return (
		<>
			<Hero />
			<AfterHero />
			<HostingPlans />
			<WeLoveHelping />
			<Comparision />
			{/* <Search /> */}
			<ResHost />
			<SupportAndAssitance />
			<EasySetup />
			<BestResellerHostingProvider />
			<Include />
			<BenefitsOfReseller />
			<LeftRight />
			<PeoplesChoice />
			<CMS />
			<CreateAWebsite />
			<FAQS />
		</>
	);
}
