import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import WhatIsHosting from "./components/WhatIsHosting";
import WhatMakesNestNepal from "./components/WhatMakesNestNepal";
import WhichIsBestForYou from "./components/WhichIsBestForYou";

export const metadata = {
	title: "High-Performance Hosting by Nest Nepal - Fast & Secure",
	description:
		"Elevate your online presence with Nest Nepal's premium web hosting services. Experience blazing-fast speeds, unwavering reliability, and top-notch security for your website.",
	keywords:
		"web hosting, fast hosting, reliable hosting, secure hosting, Nest Nepal hosting, website performance",
};

export default async function page() {
	return (
		<>
			<Hero />
			<HostingPlans />
			<WhichIsBestForYou />
			<WhatMakesNestNepal />
			<WhatIsHosting />
		</>
	);
}
