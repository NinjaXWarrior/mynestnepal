import React from "react";

function Hero() {
	return (
		<section class="px-4 lg:px-16 py-20 bg-[#84c0fc] text-[#212529]">
			<div class="grid lg:grid-cols-2 gap-16 md:gap-28 items-center">
				<div>
					<h1 class="font-black text-3xl md:text-7xl font-['source_serif_pro'] leading-[36px] md:leading-[72px] mb-12 text-black">
						Become our Partner
					</h1>

					<button
						class="text-lg capitalize px-8 py-3 bg-[#242424] hover:bg-white rounded text-white hover:text-[#242424] font-medium"
						data-partnersip-modal-open
					>
						apply now
					</button>

					<h2 class="font-semibold text-3xl mt-10 capitalize">
						no investment required
					</h2>

					<p class="mt-5 leading-relaxed">
						Whether you're an Individual or a Company, We know You're an Awesome
						Expert. We know how to make a use of your Expertise.
					</p>
				</div>

				<div class="mx-auto">
					<img
						src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9aad9205-dba7-4bec-4bac-1d8e29da2400/public"
						alt="become our partner"
						loading="lazy"
					/>
				</div>
			</div>
		</section>
	);
}

export default Hero;
