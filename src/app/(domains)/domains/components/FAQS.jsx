const menuItem = [
	{
		question: "What are the most popular global domain extensions?",
		answer: `The most recognized options include .com for businesses, .net for tech infrastructure, .org for communities, and .io for tech startups.`,
	},
	{
		question: "How do I host a registered domain?",
		answer: `Connect your domain to any active web server by updating your primary nameserver addresses inside your registrar's dashboard management tool.`,
	},
	{
		question: " What are the nameservers for Nest Nepal hosting? ",
		answer: `To point your domain name to Nest Nepal hosting servers, please use our official nameservers: ns1.nestnepal.com and ns2.nestnepal.com.`,
	},
	{
		question: "What is DNS Management?",
		answer: `DNS Management lets you easily connect your domain names to web servers, email hosting providers, and custom cloud apps via a console.`,
	},
	{
		question:
			"What is ID Protection for domain names?",
		answer: `ID Protection hides your personal contact details from the public WHOIS directory to keep you safe from spammers and automated hackers.`,
	},
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ containerClass="mb-16" menuItem={menuItem} />;
}

export default FAQS;
