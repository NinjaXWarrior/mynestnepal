import Link from "next/link";
import React from "react";

function Collaborate() {
	return (
		<section class="px-4 lg:px-16 py-20">
			<div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
				<div class="mx-auto">
					<img
						src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a3f27c5e-5523-495f-c665-1c54d85bcf00/public"
						alt="collaboration"
						loading="lazy"
					/>
				</div>

				<div>
					<p class="mb-4 text-sm tracking-wider">Collaborate</p>

					<p class="mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px]">
						Make smart schedules for meetings
					</p>

					<p class="mb-8 md:text-xl md:leading-relaxed">
						Check coworkers' availability with shared calendars by layering
						their calendars in a single view. Share calendars to let your
						teammates know your schedule. The shareable calendar integrates
						seamlessly with Gmail, Meet, Drive, etc. so that you always know
						what to do next.
					</p>

					<Link
						href="#plans"
						class="text-2xl text-blue-500 capitalize underline underline-offset-4 flex items-center gap-2"
					>
						configure{" "}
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
					</Link>
				</div>
			</div>
		</section>
	);
}

export default Collaborate;
