import React from "react";

function HowWorks() {
	return (
		<section class="px-4 lg:px-16 py-20" id="plans">
			<p class="font-black text-[#1D2A3B] text-4xl md:text-6xl font-['source_serif_pro'] mb-16 md:text-center leading-[42px] md:leading-[72px]">
				How does Nest Nepal Partnership Program works ?
			</p>

			<ul class="grid sm:grid-cols-2 md:grid-cols-4 gap-8 2xl:gap-16">
				<li>
					<img
						src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/0d4a37cf-71c6-40fc-96d7-56e55d2d8a00/public"
						width="100px"
						height="100px"
						loading="lazy"
						alt="step 1"
					/>
					<h2 class="text-2xl font-semibold capitalize mt-5 mb-3 text-[#242424]">
						Partner signs up
					</h2>
					<p class="leading-relaxed">
						One with specific skill signs up the partnership program.
					</p>
				</li>
				<li>
					<img
						src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/414f0208-c502-413c-23cf-2a5d4bf49e00/public"
						alt="step 2"
						width="100px"
						height="100px"
						loading="lazy"
					/>
					<h2 class="text-2xl font-semibold capitalize mt-5 mb-3 text-[#242424]">
						Client orders
					</h2>
					<p class="leading-relaxed">
						Client places the order for service at Nest Nepal.
					</p>
				</li>
				<li>
					<img
						src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/59941f62-0779-4fa4-afa9-992f58aa2c00/public"
						alt="step 3"
						width="100px"
						height="100px"
						loading="lazy"
					/>
					<h2 class="text-2xl font-semibold capitalize mt-5 mb-3 text-[#242424]">
						We connect
					</h2>
					<p class="leading-relaxed">
						We connect the Client with Appropriate Partner with the Skill
						analyzing all the Abilities of Partner.
					</p>
				</li>
				<li>
					<img
						src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/4c118785-c4be-4fd1-4836-2bdadfb3a400/public"
						alt="setp 4"
						width="100px"
						height="100px"
						loading="lazy"
					/>
					<h2 class="text-2xl font-semibold capitalize mt-5 mb-3 text-[#242424]">
						Done
					</h2>
					<p class="leading-relaxed">
						You will get to handle the client's work and keep the money.
					</p>
				</li>
			</ul>
		</section>
	);
}

export default HowWorks;
