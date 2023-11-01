import Link from "next/link";
import React from "react";

function CreateAWebsite() {
	return (
		<section class="px-4 lg:px-16 pt-16 pb-16 lg:pb-0 flex flex-col grow-0 justify-center items-center">
			<div class="container mx-auto md:4/4">
				<div class="mx-auto flex flex-col gap-4 items-center">
					<p class="text-center font-bold text-4xl md:text-6xl font-['source_serif_pro'] flex gap-4 flex-col sm:flex-row sm:items-center">
						Unleash Your Potential with Office 365 & Redefine Work with Zoho
						Workplace
					</p>
					<p class="md:text-center text-xl text-[#485c77]">
						Elevate your work experience as you harness the full might of
						Microsoft's renowned suite. Embrace the power of a unified platform
						that adapts to your needs, helping you conquer every challenge that
						comes your way.
					</p>
				</div>

				<div class=" px-4 py-20 grid md:grid-cols-2 gap-x-5 gap-y-10">
					<div class="flex flex-col flex-wrap px-10">
						<div>
							<img src="/images/other/microsoft.png" alt="" />
						</div>
						<div>
							<p class="mt-4 uppercase tracking-wider">office 365</p>
						</div>
						<div class="">
							<p class="mt-3 text-6xl font-bold font-['source_serif_pro'] text-[#1D2A3B]">
								Microsoft 365 has you covered
							</p>
						</div>
						<div>
							<p class="my-5 leading-relaxed">
								The best tools. Your best team. The world at your fingertips.
								Microsoft 365 empowers your employees to do their best work from
								anywhere in the world, together in one place.
							</p>
						</div>
						<div>
							<Link href="/microsoft-office-365">
								<button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
									Get Office
								</button>
							</Link>
						</div>
					</div>

					<div class="flex flex-col flex-wrap px-10">
						<div>
							<img src="/images/other/zoho.png" alt="" />
						</div>
						<div>
							<p class="mt-4 uppercase tracking-wider">zoho Workplace</p>
						</div>
						<div>
							<p class="mt-3 text-6xl font-bold font-['source_serif_pro'] text-[#1D2A3B]">
								Your life's work powered by Zoho
							</p>
						</div>
						<div>
							<p class="my-5 leading-relaxed">
								A unique and powerful software suite to transform the way you
								work. Designed for businesses of all sizes, built by a company
								that values your privacy.
							</p>
						</div>
						<div>
							<Link href="/zoho">
								<button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
									Get Zoho
								</button>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default CreateAWebsite;
