const menuItem = [
	{
		question: "What is NodeJS?",
		answer:
			" NodeJS is a popular server-side JavaScript runtime environment used to      build scalable and fast applications.",
	},
	{
		question: "What is NodeJS hosting?",
		answer:
			"NodeJS hosting is a type of web hosting that is optimized for running      NodeJS applications. It typically provides the necessary infrastructure,      tools, and support to run NodeJS applications.",
	},
	{
		question: "What are the benefits of NodeJS hosting?",
		answer:
			"NodeJS hosting offers a range of benefits, including high-performance,      scalability, and flexibility. It's ideal for running real-time      applications, APIs, and microservices.",
	},
	{
		question: "What kind of hosting plans are available for NodeJS?",
		answer:
			"NodeJS hosting plans can vary, but generally, they include shared        hosting, VPS hosting, and dedicated server hosting.",
	},
	{
		question: "Do I need any special skills to host a NodeJS application?",
		answer:
			"It depends on the hosting provider and the hosting plan you choose. Some        hosting providers offer managed NodeJS hosting plans that take care of        everything for you, while others require some technical knowledge to set up and manage.",
	},
	{
		question: "What kind of support can I expect with NodeJS hosting?",
		answer:
			"The level of support varies depending on the hosting provider and plan        you choose. However, most hosting providers offer 24/7 support through various channels like phone, email, and live chat.",
	},
	{
		question: "Can I install other software and packages with NodeJS hosting?",
		answer:
			"Yes, most NodeJS hosting providers allow you to install other software        and packages as needed to support your application.",
	},
	{
		question: "How do I choose the right NodeJS hosting provider?",
		answer:
			"It's important to consider factors such as performance, uptime,        security, support, and pricing when choosing a NodeJS hosting provider.        Look for providers that specialize in NodeJS hosting and have a good        reputation in the industry.",
	},
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
