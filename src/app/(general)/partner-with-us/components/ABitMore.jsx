import React from "react";

function ABitMore() {
	return (
		<section class="px-4 lg:px-16 py-20">
			<div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
				<div>
					<p class="mb-4 uppercase tracking-widest">a bit more</p>

					<p class="mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px]">
						Not only Information Technology
					</p>

					<p class="mb-8 md:text-xl md:leading-relaxed">
						It's a bit more than Information Technology, No Problem if you're
						not related to Websites, App or anything related to IT but there is
						always an possibility to connect. If you even provide Services like
						logistic delivery, Hardware development or anything else, We'd
						always be eager to recommend your service to our client querying
						about the service for no charges.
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
				<div class="mx-auto">
					<img
						src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a4992bb8-6f34-4cd3-8b27-28b783d1a000/public"
						alt="what is it ?"
						loading="lazy"
					/>
				</div>
			</div>
		</section>
	);
}

export default ABitMore;
