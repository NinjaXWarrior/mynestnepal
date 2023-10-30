import FAQS from "@/components/home/FAQS";
import AfterHero from "@/components/layout/AfterHero";
import PeoplesChoice from "@/components/layout/PeoplesChoice";

import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import LeftRight from "@/components/reusables/universal/LeftRight";
import AllConsistsOf from "./components/AllConsistsOf";
import BenefitsOfWeb from "./components/BenefitsOfWeb";
import BestNepaliHosting from "./components/BestNepaliHosting";
import BigImg from "./components/BigImg";
import CMS from "./components/CMS";
import Comparision from "./components/Comparision";
import CreateAWebsite from "./components/CreateAWebsite";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import LotMoreThan from "./components/LotMoreThan";
import Panel from "./components/Panel";
import StandardOnAll from "./components/StandardOnAll";
import WeLoveHelping from "./components/WeLoveHelping";

function page() {
	return (
		<>
			<Hero />
			<AfterHero />
			<HostingPlans />
			<WeLoveHelping />
			<Comparision />
			{/* <Search /> */}
			<Panel />
			<SupportAndGuidance />
			<BestNepaliHosting />
			<StandardOnAll />
			<AllConsistsOf />
			<BenefitsOfWeb />
			{/* <LeftRight /> */}
			<PeoplesChoice />
			<LotMoreThan />
			<BigImg />
			<CMS />
			<CreateAWebsite />
			<FAQS />
		</>
	);
}

export default page;
