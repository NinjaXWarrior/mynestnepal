import React from "react";

function WhatIsIt() {
	return (
		<section class="px-4 lg:px-16 py-20">
			<div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
				<div>
					<p class="mb-4 uppercase tracking-widest">what is it ?</p>

					<p class="mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px]">
						Nest Nepal Partner Program
					</p>

					<p class="mb-8 md:text-xl md:leading-relaxed">
						Nest Nepal Partner Program is a small initiative to provide the
						skilled tech enthusiasts some freelancing work related to their
						field of expertise and providing extra side income.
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
						src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/79ba83d8-7416-48fe-3f5b-1a9b8fe27c00/public"
						alt="what is it ?"
						loading="lazy"
					/>
				</div>
			</div>
		</section>
	);
}

export default WhatIsIt;
