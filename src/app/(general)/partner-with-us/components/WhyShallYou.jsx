import React from "react";

function WhyShallYou() {
	return (
		<section class="px-4 lg:px-16 py-20">
			<div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
				<div class="mx-auto">
					<img
						src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/d5cf95a4-c1cd-4844-a907-5bc374573f00/public"
						alt="Why shall you Partner ?"
						loading="lazy"
					/>
				</div>

				<div>
					<p class="mb-4 tracking-widest">Why shall you Partner ?</p>

					<p class="mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px]">
						We help you grow, You help us grow.
					</p>

					<p class="mb-8 md:text-xl md:leading-relaxed">
						Being a Web Hosting a Domain Registration Service Provider, Nest
						Nepal receives a lot of queries for lots of Common Website Related
						Works like Logo Designing for the Websites, News Portal Development,
						SEO, Blog Development, and Other Related works. There are lots of
						skilled people out there who can do these job easily but it might be
						difficult for them to get clients regarding these services so that’s
						where Nest Nepal Partnership Program comes to help.
					</p>

					<button
						data-partnersip-modal-open
						class="text-2xl text-blue-500 capitalize underline underline-offset-4 flex items-center gap-2"
					>
						get started{" "}
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							stroke-width="1.5"
							stroke="currentColor"
							class="w-6 h-6"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
							></path>
						</svg>
					</button>
				</div>
			</div>
		</section>
	);
}

export default WhyShallYou;
