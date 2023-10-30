import React from "react";

function FAQS() {
	return (
		<section class="px-4 lg:px-16 py-20">
			<p class="text-3xl md:text-5xl font-medium capitalize pb-12 border-b border-blue-500">
				frequently asked questions
			</p>

			<div class="flex flex-col justify-between gap-8 py-12 border-b border-blue-500 relative">
				<h2
					class="text-xl font-medium cursor-pointer relative"
					id="faq-question"
				>
					Q. Is Nest Nepal Partnership Program Free of Cost ?
					<span id="greaterThan">
						<i class="fa-solid fa-chevron-down absolute right-0"></i>
					</span>
					<span class="hidden" id="lessThan">
						<i class="fa-solid fa-chevron-up absolute right-0"></i>
					</span>
				</h2>
				<p class="hidden" id="faq-answer">
					YES, Nest Nepal Partnership program is absolutely free and we do
					charge nothing to you for being our Partner.
				</p>
			</div>

			<div class="flex flex-col justify-between gap-8 py-12 border-b border-blue-500">
				<h2
					class="text-xl font-medium cursor-pointer relative"
					id="faq-question"
				>
					Q. Do I need to be a Geek at the field to Apply for the Program ?
					<span id="greaterThan">
						<i class="fa-solid fa-chevron-down absolute right-0"></i>
					</span>
					<span class="hidden" id="lessThan">
						<i class="fa-solid fa-chevron-up absolute right-0"></i>
					</span>
				</h2>

				<p class="hidden" id="faq-answer">
					Not at all. However at some cases according to Project, We may need to
					Prioritize one with expertise according to Requirements but in most of
					the cases, We make sure that no one is left out.
				</p>
			</div>

			<div class="flex flex-col justify-between gap-8 py-12 border-b border-blue-500">
				<h2
					class="text-xl font-medium cursor-pointer relative"
					id="faq-question"
				>
					Q. I am a Company, Can I apply ?
					<span id="greaterThan">
						<i class="fa-solid fa-chevron-down absolute right-0"></i>
					</span>
					<span class="hidden" id="lessThan">
						<i class="fa-solid fa-chevron-up absolute right-0"></i>
					</span>
				</h2>

				<p class="hidden" id="faq-answer">
					Absolutely Yes, We’d be delighted to Partner with your company for
					Applicable Projects we receive. That will ensure a Great B2B
					relationship between you and us.
				</p>
			</div>

			<div class="flex flex-col justify-between gap-8 py-12 border-b border-blue-500">
				<h2
					class="text-xl font-medium cursor-pointer relative"
					id="faq-question"
				>
					Q. Will I be able to Negotiate with the Client about the Pricing ?
					<span id="greaterThan">
						<i class="fa-solid fa-chevron-down absolute right-0"></i>
					</span>
					<span class="hidden" id="lessThan">
						<i class="fa-solid fa-chevron-up absolute right-0"></i>
					</span>
				</h2>

				<p class="hidden" id="faq-answer">
					Yes, The Work is Yours and You charge your amount.
				</p>
			</div>

			<div class="flex flex-col justify-between gap-8 py-12 border-b border-blue-500">
				<h2
					class="text-xl font-medium cursor-pointer relative"
					id="faq-question"
				>
					Q. Do you Guarantee that I will receive the Projects for sure?
					<span id="greaterThan">
						<i class="fa-solid fa-chevron-down absolute right-0"></i>
					</span>
					<span class="hidden" id="lessThan">
						<i class="fa-solid fa-chevron-up absolute right-0"></i>
					</span>
				</h2>

				<p class="hidden" id="faq-answer">
					Well, It depends on the Type of Skill you have got. If the Project we
					receive matches your Skillset then We’d be more than happy to send you
					the Project.
				</p>
			</div>
		</section>
	);
}

export default FAQS;
