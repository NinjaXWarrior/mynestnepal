import React from "react";

function Features() {
	return (
		<section class="px-4 lg:px-16 py-16 container mx-auto">
			<div class="grid md:grid-cols-4 gap-8 2xl:gap-16">
				<div>
					<h2 class="mb-2 text-lg font-semibold">Easy Configuration</h2>
					<p class="text-sm leading-loose">
						Tomcat hosting is known for its ease of configuration, making it
						simple for developers to set up and deploy their applications.
					</p>
				</div>
				<div>
					<h2 class="mb-2 text-lg font-semibold">Robust Monitoring Tools</h2>
					<p class="text-sm leading-loose">
						Tomcat hosting often comes with built-in monitoring tools that
						provide real-time insight into server performance and resource
						usage.
					</p>
				</div>
				<div>
					<h2 class="mb-2 text-lg font-semibold">Compatibility with Apache</h2>
					<p class="text-sm leading-loose">
						Tomcat hosting is designed to work seamlessly with Apache, allowing
						developers to leverage the benefits of both servers.
					</p>
				</div>
				<div>
					<h2 class="mb-2 text-lg font-semibold">Active Community</h2>
					<p class="text-sm leading-loose">
						Tomcat has a large and active community of developers and users who
						contribute to its ongoing development and offer support and advice
						to users.
					</p>
				</div>
			</div>
		</section>
	);
}

export default Features;
