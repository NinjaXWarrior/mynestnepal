import Hero from "./components/Hero";
import RegistrationInNepal from "./components/RegistrationInNepal";
import WhatIsWhois from "./components/WhatIsWhois";

export const metadata = {
	title: "WHOIS Lookup - Nest Nepal",
	keywords:
		"whois lookup tool nepal, nepal domain whois, whois lookup nepal, whois lookup nest nepal",
	description:
		"With our Whois lookup tool, you can find out who is the owner of a domain and whether the one you want is available.",
};

export default async function page() {
	return (
		<>
			<Hero />
			<WhatIsWhois />
			<RegistrationInNepal />
		</>
	);
}
