import DeveloperSupport from "./components/DeveloperSupport";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import MeetOurExperts from "./components/MeetOurExperts";
import NeedHelp from "./components/NeedHelp";

export const metadata = {
	title: "Exceptional Support at Nest Nepal: We're Here to Help",
	keywords:
		"Exceptional Customer Support at Nest Nepal: We're Here to Assist You",
	description:
		"Experience top-notch customer support at Nest Nepal. Our dedicated team is ready to assist you with any questions or issues you may have. Contact us for prompt and reliable solutions.",
};

export default async function page() {
	return (
		<>
			<Hero />
			<DeveloperSupport />
			<MeetOurExperts />
			<FAQS />
			<NeedHelp />
		</>
	);
}
