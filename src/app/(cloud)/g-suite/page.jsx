import AfterHero from "@/components/layout/AfterHero";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import Include from "./components/Include";
import Comparision from "./components/Comparision";
import Security from "./components/Security";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import EaseComfortability from "./components/EaseComfortability";
import Flexibility from "./components/Flexibility";
import Collaborate from "./components/Collaborate";
import EasyManagement from "./components/EasyManagement";
import CreateAWebsite from "./components/CreateAWebsite";
import FAQS from "./components/FAQS";

export const metadata = {
	title: "Buy Google WorkSpace (G-Suite) in Nepal - Best Reseller",
	keywords:
		"google workspace in nepal, gsuite in nepal, buy google workspace in nepal, buy gsuite in nepal, google workspace reseller in nepal, gsuite reseller in nepal, cheap google workspace in nepal, cheap gsuite in nepal, authorized gsuite reseller in nepal, authorized google workspace reseller in nepal",
	description:
		"Buy G-Suite in Nepal at Rs. 499 per month from Nest Nepal. Get your Google WorkSpace from Nepal's Best Reseller at an affordable price with 24/7 Support.",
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
			<Security />
			<WeLoveHelping />
			<EaseComfortability />
			<Flexibility />
			<Collaborate />
			<EasyManagement />
			<CreateAWebsite />
			<FAQS />
		</>
	);
}
