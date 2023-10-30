import BusinessProtection from "./components/BusinessProtection";
import ChooseAnyName from "./components/ChooseAnyName";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import IdProtection from "./components/IdProtection";
import Pricing from "./components/Pricing";
import RegisterAndMakePresence from "./components/RegisterAndMakePresence";
import RegistrationInNepal from "./components/RegistrationInNepal";
import WhatAreAvilable from "./components/WhatAreAvilable";
import WhatDoYoutGet from "./components/WhatDoYoutGet";

export const metadata = {
	title: "Domain Registration in Nepal | Buy Domains | Nest Nepal",
	keywords:
		"register a domain, domain registration in nepal, domain registration, domain register, cheap domain registrar, domain in nepal",
	description:
		"Domain Registration in Nepal now becomes easy at Nepal's best web hosting and Domain Registration Company. Get your Domain registration service today at Nest Nepal.",
};

export default async function page() {
	return (
		<>
			<Hero />
			<Pricing />
			<ChooseAnyName />
			<RegistrationInNepal />
			<RegisterAndMakePresence />
			<WhatAreAvilable />
			<WhatDoYoutGet />
			<BusinessProtection />
			<IdProtection />
			<FAQS />
		</>
	);
}
