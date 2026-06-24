const menuItem = [
	{
		question: "What is Node.js hosting?",
		answer:
			"Node.js hosting is a hosting environment designed to run applications built with Node.js. It allows developers to deploy web applications, APIs, real-time services, and backend systems with the performance and flexibility required for modern development.",
	},
	{
		question: "Why choose Nest Nepal for Node.js hosting in Nepal?",
		answer:
			"Nest Nepal provides reliable Node.js hosting backed by high-performance infrastructure, NVMe SSD storage, free SSL certificates, automated backups, local payment options, and 24/7 support from a team that understands the needs of developers and businesses in Nepal.",
	},
	
	{
		question: " Which applications can be hosted on Node.js hosting?",
		answer:
			"Node.js hosting is suitable for a wide range of projects, including web applications, REST APIs, chat platforms, e-commerce solutions, SaaS applications, dashboards, booking systems, and other custom backend services.",
	},
	{
		question: "Can I upgrade my hosting resources as my application grows?",
		answer:
			"Absolutely. As your traffic and resource requirements increase, you can upgrade your CPU, RAM, storage, and other hosting resources without moving your application to a different server environment.",
	},
	{
		question: "Does Nest Nepal provide backups and technical support for Node.js hosting?",
		answer:
			"Yes. All Node.js hosting plans include automated backups and access to our local support team. Whether you need assistance with deployment, configuration, troubleshooting, or general hosting queries, our experts are available 24/7 to help.",
	},
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
