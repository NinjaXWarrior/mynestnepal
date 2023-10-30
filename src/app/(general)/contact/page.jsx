import AfterHero from "./components/AfterHero";
import Hero from "./components/Hero";
import Map from "./components/Map";
import Social from "./components/Social";

export const metadata = {
	title: "Contact Us - Nest Nepal | Top Nepal Web Hosting",
	description:
		"Get in touch with Nest Nepal's expert team through our contact page. Reach out for inquiries, support, or information about the best web hosting services in Nepal.",
	keywords:
		"Contact Nest Nepal, web hosting support, inquiry, customer service, Nepal hosting company, contact information",
};

export default async function page() {
	return (
		<>
			<Hero />
			<AfterHero />
			<Social />
			<Map />
		</>
	);
}
