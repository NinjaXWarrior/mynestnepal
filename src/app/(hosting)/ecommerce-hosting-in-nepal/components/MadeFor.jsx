import React from "react";

function MadeFor() {
	return (
		<section class="container mx-auto px-4 lg:px-16 py-20 text-center">
			<p class="text-3xl md:text-5xl font-extralight leading-[36px] md:leading-[60px]">
				Made for Your Favourite Apps!
			</p>

			<div class="grid md:grid-cols-3 gap-8 mt-16 justify-items-center">
				<img
					src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/cc441c25-4d13-4764-87d5-aea9a41bde00/public"
					alt="python based apps can be easily deployed with nest nepal ecommerce hosting"
					loading="lazy"
				/>
				<img
					src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/fd8df973-1879-4adf-5a04-63810d60df00/public"
					alt="joomla based web apps can also be created and run for online business with nest nepal ecommerce hosting"
					loading="lazy"
				/>
				<img
					src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/4c869f00-ef46-4e1d-7973-17304ed7fb00/public"
					alt="wordpress can be used for creating online ecommerce store inside nest nepal ecommerce hosting plan"
					loading="lazy"
				/>
			</div>
		</section>
	);
}

export default MadeFor;
