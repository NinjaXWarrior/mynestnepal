import React from "react";

function WhatAreAvilable() {
	return (
		<section class="px-4 lg:px-16 py-20">
			<div class="container mx-auto">
				<p class="text-3xl md:text-5xl font-extralight leading-[42px] md:leading-[60px] md:text-center">
					What are Available ?
				</p>

				<div class="grid md:grid-cols-3 gap-8 2xl:gap-16 mt-16">
					<div>
						<h2 class="text-lg font-semibold mb-4">ID protection</h2>
						<p>
							Eliminate Spam on your Mailbox, Protect your Identity & Hold on
							your Privacy with our ID Protection.
						</p>
					</div>
					<div>
						<h2 class="text-lg font-semibold mb-4">DNS management</h2>
						<p>
							Manage the DNS of your Domain without Needing to spend extra cents
							on any other DNS Management Platform
						</p>
					</div>
					<div>
						<h2 class="text-lg font-semibold mb-4">EPP code</h2>
						<p>
							You get an easy access to your EPP Code so that You can transfer
							the domain anytime when you wish.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}

export default WhatAreAvilable;
