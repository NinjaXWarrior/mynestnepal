import FAQS from "@/components/home/FAQS";
import AfterHero from "@/components/layout/AfterHero";
import PeoplesChoice from "@/components/layout/PeoplesChoice";

import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import LeftRight from "@/components/reusables/universal/LeftRight";
import AllConsistsOf from "@/components/web-hosting/AllConsistsOf";
import BenefitsOfWeb from "@/components/web-hosting/BenefitsOfWeb";
import BestNepaliHosting from "@/components/web-hosting/BestNepaliHosting";
import BigImg from "@/components/web-hosting/BigImg";
import CMS from "@/components/web-hosting/CMS";
import Comparision from "@/components/web-hosting/Comparision";
import CreateAWebsite from "@/components/web-hosting/CreateAWebsite";
import Hero from "@/components/web-hosting/Hero";
import HostingPlans from "@/components/web-hosting/HostingPlans";
import LotMoreThan from "@/components/web-hosting/LotMoreThan";
import Panel from "@/components/web-hosting/Panel";
import StandardOnAll from "@/components/web-hosting/StandardOnAll";
import WeLoveHelping from "@/components/web-hosting/WeLoveHelping";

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
			<LeftRight />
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
