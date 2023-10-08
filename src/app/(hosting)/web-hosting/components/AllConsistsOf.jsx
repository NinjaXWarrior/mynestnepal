import Card from "../../../../components/reusables/Card";
import Image from "next/image";

function AllConsistsOf() {
	const content = [
		{
			name: "Scalability",
			des: "Get Started with what you actually need and upgrade when you need more power and resources.",
			icon: `<Image src="/images/web-hosting/scalability.png" alt="" height={100} width={100} />
`,
		},
		{
			name: "24/7 network security",
			des: "Get peace of mind, knowing network security and DDoS protection is monitored around the clock.",
			icon: `<Image src="/images/web-hosting/security.png" alt="" height={100} width={100} />
`,
		},
		{
			name: "1-click install",
			des: "Get access to over 150 free apps to create CMS sites (WordPress,	Joomla), forums and blogs through Softaculous.",
			icon: `<Image src="/images/web-hosting/install.png" alt="" height={100} width={100} />`,
		},
		{
			name: "Free SSL Certificate",
			des: "Powered by Let's Encrypt, each SSL Certificate provided helps secure the connection between your websites and your visitors.",
			icon: `<Image src="/images/web-hosting/globe.png" alt="" height={100} width={100} />`,
		},
	];
	return (
		<section class="my-10 mb-24">
			<div class="container mx-auto">
				<div class="flex flex-col items-center gap-3 mb-10">
					<div class="title text-5xl font-['source_sans_serif']">
						<span>
							All <span class="text-[#3166C2]">Unlimited Hosting Plans</span>{" "}
							Consists of
						</span>
					</div>
				</div>
				<div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
					{content.map(({ name, des, icon }) => (
						<Card name={name} des={des} icon={icon}>
							<div>{icon}</div>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}

export default AllConsistsOf;
