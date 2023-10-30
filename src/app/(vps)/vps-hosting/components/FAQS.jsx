const menuItem = [
	{
		question: "What is VPS Hosting in Nepal",
		answer:
			"Virtual Private Server hosting, aka VPS hosting, is a website hosting environment that allows for resources such as RAM and CPU to be dedicated to your account. This is achieved by virtualising a Dedicated server and splitting the resources amongst the users on that server.",
	},
	{
		question: "Is Nest Nepal reliable for VPS Hosting in Nepal ?",
		answer:
			"Right alongside awesome support and blazing fast server speeds is the need to have a web hosting provider that you can depend on. Depend on Nest Nepal Web Hosting! We’re the best VPS hosting provider! We understand that there’s nothing more frustrating than server downtime.",
	},
	{
		question: "What is the difference between Shared vs VPS Hosting?",
		answer:
			"Users of Shared hosting all share the resources on the server their websites are on. There is no guarantee of RAM or CPU with Shared hosting. Shared hosting also does not provide full root access to the server, as opposed to a VPS hosting package where users are given full root access to perform commands and make configuration changes to their hosting environment.",
	},
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
