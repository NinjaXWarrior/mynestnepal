function Testimonials() {
	return (
		<section class="px-4 lg:px-16 py-20 bg-[#D7E9FD]">
			<div class="container mx-auto">
				<div class="lg:flex gap-20 lg:gap-28 items-center">
					<div class="lg:w-1/2 mb-16 lg:mb-0">
						<p class="mb-4 text-lg uppercase tracking-wider">
							testimonials and reviews
						</p>

						<p class="mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl font-['Poppins'] leading-[42px] md:leading-[72px]">
							What Clients are Saying about us
						</p>

						<p class="mb-5 md:text-xl">
							Don't just take our word for it, here is what some of our
							customers have to say
						</p>

						<a
							href="https://www.trustpilot.com/review/nestnepal.com"
							target="_blank"
							class="text-2xl text-blue-500 capitalize underline underline-offset-4 flex items-center gap-2"
						>
							check trustpilot{" "}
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
						</a>
					</div>

					<div
						id="default-carousel"
						class="relative lg:w-1/2 pt-2 lg:pt-12"
						data-carousel="slide"
					>
						<div class="relative h-96 overflow-hidden rounded-lg md:h-96">
							<div class="hidden duration-700 ease-in-out" data-carousel-item>
								<div class="space-y-0 lg:space-y-10">
									<p class="text-lg italic">
										Nest Nepal is the best domain and web hosting provider in
										Nepal. They are really good at technical or any support you
										want. Setting up the services were easy with them. Best!!!
									</p>

									<div class="flex items-center gap-[12px]">
										<img
											loading="lazy"
											src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/d9013d32-e0f7-45a4-7dbe-7cfc6ef0ef00/public"
											alt="reviewer"
											width="60px"
											height="60px"
											class="rounded-full"
										/>

										<div>
											<p class="font-semibold font-['source_serif_pro'] text-xl md:text-2xl">
												Rishav Khatri
											</p>
											<p class="md:text-lg">Nest Nepal Customer</p>
										</div>
									</div>
								</div>
							</div>
							<div class="hidden duration-700 ease-in-out" data-carousel-item>
								<div class="space-y-10">
									<p class="text-lg italic">
										The hosting platform is lightning-fast, reliable, and
										incredibly easy to use. I've never experienced any downtime
										or technical issues, and whenever I have a question or
										concern, the support team is always there to help, providing
										quick and effective solutions. I've been using Nest Nepal
										for more than a years now, and I can honestly say that I've
										never been happier with a hosting provider.
									</p>

									<div class="flex items-center gap-[12px]">
										<img
											loading="lazy"
											src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/1c9d08fb-616a-46b9-1d45-dbb831b75b00/public"
											alt="reviewer"
											width="60px"
											height="60px"
											class="rounded-full"
										/>

										<div>
											<p class="font-semibold font-['source_serif_pro'] text-xl md:text-2xl">
												Nabeen Gaire
											</p>
											<p class="md:text-lg">Nest Nepal Customer</p>
										</div>
									</div>
								</div>
							</div>
							<div class="hidden duration-700 ease-in-out" data-carousel-item>
								<div class="space-y-10">
									<p class="text-lg italic">
										The support system and live chat were really lovely and
										smooth. They responded instantly.
									</p>

									<div class="flex items-center gap-[12px]">
										<img
											loading="lazy"
											src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/1b9dd80e-6074-4f3e-6c95-74c3c4948100/public"
											alt="reviewer"
											width="60px"
											height="60px"
											class="rounded-full"
										/>

										<div>
											<p class="font-semibold font-['source_serif_pro'] text-xl md:text-2xl">
												Sujan Kandel
											</p>
											<p class="md:text-lg">UI / UX designer</p>
										</div>
									</div>
								</div>
							</div>
							<div class="hidden duration-700 ease-in-out" data-carousel-item>
								<div class="space-y-10">
									<p class="text-lg italic">
										Efficient, great for business. Friendly customer service,
										that quickly resolves technical issues.
									</p>

									<div class="flex items-center gap-[12px]">
										<img
											loading="lazy"
											src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/a82e2aa0-9cc6-4ca6-e795-eafc0ea37f00/public"
											alt="reviewer"
											width="60px"
											height="60px"
											class="rounded-full"
										/>

										<div>
											<p class="font-semibold font-['source_serif_pro'] text-xl md:text-2xl">
												Saugat Rimal
											</p>
											<p class="md:text-lg">Developer</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default Testimonials;
