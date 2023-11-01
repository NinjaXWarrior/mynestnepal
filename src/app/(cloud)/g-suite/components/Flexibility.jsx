import Link from "next/link";
import React from "react";

function Flexibility() {
	return (
		<section class="px-4 lg:px-16 py-20">
			<div class="container mx-auto md:4/4">
				<div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
					<div>
						<p class="mb-4 text-sm tracking-wider">
							The Flexibility You Deserve
						</p>

						<p class="mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px]">
							Conduct HD video meetings
						</p>

						<p class="mb-8 md:text-xl md:leading-relaxed">
							Host HD video conferences with Google Meet for up to 250
							participants within or outside your team. Get great features like
							built-in screen-sharing, automatic focus on whoever is speaking,
							intelligent muting to prevent background noise.
						</p>

						<Link href="#plans">
							<button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
								Start Now
							</button>
						</Link>
					</div>
					<div class="mx-auto">
						<img
							src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/f0b5a892-3a89-4ee9-94f2-b640d3608600/public"
							alt="HD google meetings"
							loading="lazy"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}

export default Flexibility;
