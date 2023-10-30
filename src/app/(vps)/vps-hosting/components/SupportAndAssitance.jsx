import React from "react";

function SupportAndAssitance() {
	return (
		<section class="px-4 lg:px-16 bg-[#3166C2] text-[#ffffff] container mx-auto support-container">
			<div class="flex flex-wrap container mx-auto">
				<div class="grid lg:grid-cols-2 gap-8 items-center">
					<div class="hidden md:block support-image">
						<img
							src="/images/cloud-hosting/cloud-hero-bg.png"
							alt="we love helping you"
							class="ml-0 "
						/>
					</div>

					<div>
						<p class="mb-5 font-black text-4xl md:text-6xl font-['source_serif_pro']">
							We love helping you.
						</p>

						<p class="md:text-xl leading-relaxed">
							Our in-house, expert team is always on hand to help answer your
							questions, get you started, and grow your presence online.
							<br />
							<br />
							Nest Nepal engineers are available 24/7 to discuss your
							requirements and suggest the best solution for you.
							<br />
							<br />
							We will never sell you something you do not need, and all
							consultants are also support technicians so will be able to
							understand your requirements and explain your options.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}

export default SupportAndAssitance;
