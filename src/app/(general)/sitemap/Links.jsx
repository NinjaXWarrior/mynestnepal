import React from "react";

function Links() {
	return (
		<section class="px-4 lg:px-16 my-10">
			<div class="mb-10">
				<h1 class="text-7xl font-bold text-[#2C76D6] font-['source_serif_pro']">
					Sitemap
				</h1>
			</div>
			<div class="grid md:grid-cols-3 gap-9">
				<div class="flex flex-col gap-y-4">
					<h1 class="text-blue-500 mb-4 mt-8">Domains</h1>
					<h1 class="">
						{" "}
						<a href="/domains"> Search Your Domain </a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer">
							Transfer Your Domain
						</a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="/whois">WHOIS Lookup</a>{" "}
					</h1>
				</div>
				<div class="flex flex-col gap-y-4">
					<h1 class="text-blue-500 mb-4 mt-8">Hostings</h1>
					<h1>
						{" "}
						<a href="/web-hosting">Web Hosting</a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="/cloud-hosting">Cloud Hosting</a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="/wordpress-hosting-in-nepal">WordPress Hosting</a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="/ecommerce-hosting-in-nepal">
							Managed eCommerce Hosting
						</a>{" "}
					</h1>
				</div>
				<div class="flex flex-col gap-y-4">
					<h1 class="text-blue-500 mb-4 mt-8">Application Hosting</h1>
					<h1>
						{" "}
						<a href="/nodejs-hosting-in-nepal">NodeJs Hosting</a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="/python-hosting-in-nepal">Python Hosting</a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="/django-hosting-in-nepal">Django Hosting</a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="/tomcat-hosting-in-nepal">Tomcat Hosting</a>{" "}
					</h1>
				</div>
			</div>
			<div class="grid md:grid-cols-3 gap-9">
				<div class="flex flex-col gap-y-4">
					<h1 class="text-blue-500 mb-4 mt-8">VPS</h1>
					<h1>
						{" "}
						<a href="/nepal-based-vps-hosting"> Nepal Based VPS Hosting</a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="/vps-hosting">VPS Hosting in Nepal</a>{" "}
					</h1>
				</div>
				<div class="flex flex-col gap-y-4">
					<h1 class="text-blue-500 mb-4 mt-8">Emails</h1>
					<h1>
						{" "}
						<a href="/g-suite">GSuite</a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="/g-suite">Google Workspace</a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="/ox-app-suite">OX App Suite</a>{" "}
					</h1>
				</div>
				<div class="flex flex-col gap-y-4">
					<h1 class="text-blue-500 mb-4 mt-8">Affiliate Program</h1>
					<h1>
						{" "}
						<a href="/affiliates">Join Now</a>{" "}
					</h1>
					<h1>
						{" "}
						<a href="/affiliates/resources">Resources</a>{" "}
					</h1>
				</div>
			</div>
			<div class="grid md:grid-cols-3 gap-9">
				<div class="flex flex-col gap-y-4">
					<h1 class="text-blue-500 mb-4 mt-8">Help</h1>
					<h1 class="">
						{" "}
						<a href="https://myaccount.nestwebhost.com/knowledgebase">
							{" "}
							Knowledgebase{" "}
						</a>{" "}
					</h1>
					<h1 class="">
						{" "}
						<a href="https://myaccount.nestwebhost.com/supporttickets.php">
							{" "}
							Open a Support Ticket{" "}
						</a>{" "}
					</h1>
					<h1 class="">
						{" "}
						<a href="https://myaccount.nestwebhost.com/knowledgebase">
							{" "}
							Knowledgebase{" "}
						</a>{" "}
					</h1>
				</div>
				<div class="flex flex-col gap-y-4">
					<h1 class="text-blue-500 mb-4 mt-8">Company</h1>
					<h1 class="">
						{" "}
						<a href="/about-us/team"> Our Team </a>{" "}
					</h1>
					<h1 class="">
						{" "}
						<a href="/career"> Careers </a>{" "}
					</h1>
					<h1 class="">
						{" "}
						<a href="/support"> Support </a>{" "}
					</h1>
					<h1 class="">
						{" "}
						<a href="/contact"> Contact </a>{" "}
					</h1>
				</div>
				<div class="flex flex-col gap-y-4">
					<h1 class="text-blue-500 mb-4 mt-8">Legal</h1>
					<h1 class="">
						{" "}
						<a href="/terms-of-service"> Terms Of Services </a>{" "}
					</h1>
					<h1 class="">
						{" "}
						<a href="/privacy-policy"> Privacy Policy </a>{" "}
					</h1>
				</div>
			</div>
		</section>
	);
}

export default Links;
