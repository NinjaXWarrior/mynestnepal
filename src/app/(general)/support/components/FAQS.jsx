import React from "react";

function FAQS() {
	return (
		<section class="px-4 lg:px-16 py-20">
			<h1 class="text-center text-[#242424] font-black text-4xl md:text-6xl font-['playfair-display'] leading-[42px] md:leading-[72px] mb-16">
				Frequently Asked Questions
			</h1>

			<div class="grid md:grid-cols-2 gap-16 md:gap-40">
				<div>
					<h2 class="mb-3 text-lg font-medium text-[#242424] capitalize">
						What is Shared Hosting?
					</h2>
					<p class="text-[#565B76] leading-relaxed">
						A shared web hosting service is one in which several websites are
						hosted on a single web server that is linked to the Internet. Since
						the total cost of server servicing is distributed over multiple
						clients, this is usually the most cost-effective hosting choice.
					</p>
				</div>
				<div>
					<h2 class="mb-3 text-lg font-medium text-[#242424] capitalize">
						What Payment Method do you accept ?
					</h2>
					<p class="text-[#565B76] leading-relaxed">
						We accept almost every payment method available locally. Here are
						some major payment method listed: Credit/Debit cards, PayPal, Esewa,
						Khalti, IMEPay, Fonepay, Cellpay & Bank Transfer (Only for Nepal)
					</p>
				</div>
			</div>
			<div class="grid md:grid-cols-2 gap-16 md:gap-40 mt-16">
				<div>
					<h2 class="mb-3 text-lg font-medium text-[#242424] capitalize">
						What Actually is Domain Name?
					</h2>
					<p class="text-[#565B76] leading-relaxed">
						On the Internet, a domain name is an identifier string that
						specifies a sphere of administrative power, authority, or control.
						Domain names are used in a variety of networking contexts as well as
						for application-specific naming and addressing.
					</p>
				</div>
				<div>
					<h2 class="mb-3 text-lg font-medium text-[#242424] capitalize">
						Do I need to purchase an Additional SSL Certificate for HTTPS ?
					</h2>
					<p class="text-[#565B76] leading-relaxed">
						No, Since SSL are standard on all plans, You do not need to purchase
						any kind of additional SSL Certificates However you can look after
						them if you'd like to Get a Premium SSL instead of Free one.
					</p>
				</div>
			</div>
		</section>
	);
}

export default FAQS;
