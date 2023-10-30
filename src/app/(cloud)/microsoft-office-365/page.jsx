import AfterHero from "@/components/layout/AfterHero";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import Include from "./components/Include";
import Comparision from "./components/Comparision";
import StandardOnAll from "./components/StandardOnAll";
import WeLoveHelping from "./components/WeLoveHelping";
import BestNepaliHosting from "./components/BestNepaliHosting";
import BuildIdeasWithEase from "./components/BuildIdeasWithEase";
import CoolColaboration from "./components/CoolColaboration";
import RealTime from "./components/RealTime";
import FAQS from "./components/FAQS";

export const metadata = {
	title: "Buy Microsoft Office 365 in Nepal | Trusted Microsoft Reseller",
	keywords:
		"office 365, microsoft 365, outlook 365, microsoft 365 office, office outlook 365, microsoft 365 pricing, mail 365, mail 365 outlook, microsoft outlook 365, microsoft office, email 365, windows 365, microsoft 365 email, microsoft 365 pricing, microsoft 365 business, buy microsoft office, microsoft products, microsoft 365 price in nepal, office 365 price in nepal, microsoft 365 reseller in nepal, Microsoft Office 365 in nepal, microsoft reseller in nepal",
	description:
		"Buy Microsoft Office 365 from a trustworthy Microsoft reseller in Nepal. Enjoy genuine software and top-notch support for your productivity requirements.",
};

export default async function page() {
	return (
		<>
			<Hero />
			<AfterHero />
			<Plans />
			<Include />
			{/* <Search /> */}
			<Comparision />
			<StandardOnAll />
			<WeLoveHelping />
			<BestNepaliHosting />
			<BuildIdeasWithEase />
			<CoolColaboration />
			<RealTime />
			<FAQS />
		</>
	);
}
