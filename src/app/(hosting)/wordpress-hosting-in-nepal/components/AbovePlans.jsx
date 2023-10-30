import React from "react";

function AbovePlans() {
	return (
		<section class="px-1 lg:px-16 pt-20 bg-[#ffffff]">
			<div class="grid md:grid-cols-2 md:divide-x sm:border md:border-none sm:divide-y md:divide-y-0">
				<div class="flex flex-row justify-center items-center container px-10 py-10">
					<div>
						<img
							src="/images/home/fb-rating.png"
							alt=""
							class="mb-[10px]"
							width="99px"
						/>
						<div class="flex flex-row space-x-0">
							<p class="mr-[5px] font-light">4.8</p>
							<i class="fa-solid fa-star text-orange-400"></i>
							<i class="fa-solid fa-star text-orange-400"></i>
							<i class="fa-solid fa-star text-orange-400"></i>
							<i class="fa-solid fa-star text-orange-400"></i>
							<i class="fa-solid fa-star text-orange-400"></i>
						</div>
					</div>
					<div class="ml-[20px]">
						<p>
							Nominated as "Top Web Hosting Provider" of 2023 by Forbes Advisor.
						</p>
					</div>
				</div>
				<div class="flex flex-row justify-center items-center container px-10 py-10">
					<div>
						<img
							src="/images/home/trustpilot_logo.png"
							alt=""
							class="mb-[10px]"
							width="99px"
						/>
						<div class="flex flex-row space-x-1">
							<p class="mr-[5px] font-light">4.9</p>
							<img
								src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
								alt=""
								width="99px"
							/>
						</div>
					</div>
					<div class="ml-[20px] px-9">
						<p>
							Rated as Excellent on Trustpilot with a 4.9/5 Trustscore based on
							6,876 customer reviews.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}

export default AbovePlans;
