import Banners from "./components/Banners";
import Details from "./components/Details";
import Hero from "./components/Hero";

export const metadata = {
	title: "Nest Nepal Affiliate Resources | Nest Nepal Affiliates",
	description:
		"There are over 100 Nest Nepal affiliate resources to choose from, including banners and text links, based on the product you choose.",
};

export default async function page() {
	return (
		<>
			<Hero />
			<Banners />
			<Details />
		</>
	);
}
