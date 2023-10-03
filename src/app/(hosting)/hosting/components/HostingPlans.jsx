import Card from "@/components/reusables/hosting/Card.astro";
import React from "react";

function HostingPlans() {
	return (
		<section class="container mx-auto my-16 px-10">
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-10">
				<Card
					title="Shared Hosting"
					startPrice="90/mo"
					des="Bring your first website to life with our feature-rich shared hosting plans at the best hosting prices."
					link="/web-hosting"
				/>
				<Card
					title="WordPress Hosting"
					startPrice="2499/yr"
					des="Top-class speed, security and expert support 24/7, apt for your WordPress sites."
					link="/wordpress-hosting-in-nepal"
				/>
				<Card
					title="Cloud Hosting"
					startPrice="150	/yr"
					des="Host your web projects on a cloud that’s 10x faster, scalable and highly secured."
					link="/wordpress-hosting-in-nepal"
				/>
				<Card
					title="VPS Hosting"
					startPrice="999/mo"
					des="VPS hosting solutions that give you more power with full control, dedicated resources and more. Plus, works best for growing websites and businesses."
					link="/vps-hosting"
				/>
				<Card
					title="NodeJS Hosting"
					startPrice="150/mo"
					des="Host and scale your Node.js websites/applications on our lightning-fast SSD NVMe servers that guarantees higher speed boost. Plus, get cPanel for easy management, 24/7 expert support and more, all at a low-cost web hosting price."
					link="/nodejs-hosting-in-nepal"
				/>
				<Card
					title="eCommerce Hosting"
					startPrice="1099/mo"
					des="Run your eCommerce store with your preferred cloud providers like Digital Ocean, AWS, Linode & Vultr and enjoy best-in-class hosting experience."
					link="/vps-hosting"
				/>
			</div>
		</section>
	);
}

export default HostingPlans;
