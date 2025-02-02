import Plan from "@/components/reusables/BenefitsReusable";

const hostingData = {
	topTitle: "Web Hosting",
	topDescription: "Get all these features with our web hosting plans.",
	features: [
		{
			title: "Automatic Software Updates",
			description:
				"Keep your website secured with Automatic Updates Keep your website secured with Automatic Updates ",
			image: "/settings.png",
		},
		{
			title: "Automatic Backups",
			description:
				"Keep your website secured with Automatic Updates Keep your website secured with Automatic Updates.",
			image: "/backups.png",
		},
		{
			title: "Built-in SEO Tools",
			description:
				"Keep your website secured with Automatic Updates Keep your website secured with Automatic Updates.",
			image: "/tools.png",
		},
		{
			title: "Scalability and Traffic Handling",
			description:
				"Keep your website secured with Automatic Updates Keep your website secured with Automatic Updates",
			image: "/traffic.png",
		},
		{
			title: "Unlimited Bandwidth",
			description:
				"Keep your website secured with Automatic Updates Keep your website secured with Automatic Updates",
			image: "/bandwidth.png",
		},
		{
			title: "Easy Migration",
			description:
				"Keep your website secured with Automatic Updates Keep your website secured with Automatic Updates",
			image: "/migrations.png",
		},
	],
};

const Page = () => {
	return (
		<div>
			<Plan
				title={hostingData.topTitle}
				subtitle={hostingData.topDescription}
				features={hostingData.features}
			/>
		</div>
	);
};

export default Page;
