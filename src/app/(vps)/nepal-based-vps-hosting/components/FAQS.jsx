const menuItem = [
	{
		question:
			"What is Nepal Based VPS Hosting ? Is the VPS Present Physically in Nepal ?",
		answer:
			"Nepal Based VPS Hosting is one of our Most Selling VPS Hosting Plans where We have your Virtual Private Server directly provided From Our own Nepal based Datacenters & Architecture. Yes, The VPS is Physically present in Nepal at Kathmandu. This ensures that you have the highest speed possible and minimal latency for your Online Applications.",
	},
	{
		question: "Do I get the Root Access for the VPS ?",
		answer:
			"Yes, We do Provide Root access for the Nepal based VPS, You’re free to Provision the Web App of your choice without any Permission Limitations. That’s What Nepal Based VPS Hosting is meant for.",
	},
	{
		question: "How much is an Average Latency if Pinged ?",
		answer:
			"The Average Latency is Around 5-10ms if pinged even at peak hours.",
	},
	{
		question:
			"Can you Provide us any Example of Site Hosted at Nepal Based VPS?",
		answer:
			"Yes, Our Main Website “nestnepal.com” and Our Client Portal “myaccount.nestnepal.com” are hosted on Nepal Based VPS. This is done to ensure transparency among our clients, That’s how it works at Nest Nepal.",
	},
	{
		question: "Do you Provide Control Panel along with the VPS ?",
		answer:
			"We do Provide Control Panel with the VPS and a facility of installing it too.",
	},
	{
		question: "Can I Put cPanel on it and Resell it to Other Clients ?",
		answer:
			"We at Nest Nepal are transparent about any restrictions we have. Thus, We have no restriction regarding usage and consumption",
	},
	{
		question:
			"We at Nest Nepal are transparent about any restrictions we have. Thus, We have no restriction regarding usage and consumption",
		answer:
			"Yes, For a Very Minimal Amount, You can add Additional Storage of your requirements.",
	},
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
