const menuItem = [
	{
		question: "How can I get domain name in Nepal ?",
		answer: `Register a Domain for the Most Affordable rate in Nepal with Nest Nepal. Domain Registration in Nepal with 1-click payment & Automatic Registration.`,
	},
	{
		question: "What is a domain name?",
		answer: `A domain name is a unique name that identifies a website. For example, the domain name of Nest Nepal Web Hosting is “nestnepal.com” Each website has a domain name that serves as an address, which is used to access the website.`,
	},
	{
		question: "How can I change my domain name servers?",
		answer: `We provide full DNS control for our domain client. You can change the nameserver in your account and select the domain you want to change. There you can see the “Manage nameservers” section and you can manage your nameservers from there.`,
	},
	{
		question: "What will happen if I don't renew my domain names?",
		answer: `After 21 days before the domain’s expiration date, the domain name cannot be renewed at the regular price. The domain will go up for auction and anyone can buy that domain.`,
	},
	{
		question:
			"I cannot register the domain name despite its availability. What should I do?",
		answer: `You can contact us via live chat or generate a support ticket on our Customer Portal. We will be helping you with the problem.`,
	},
	{
		question: "Are there any fees for transferring a domain to Nest Nepal ?",
		answer: `Yes, a transfer fee (same amount as the domain registration fee) will be applied when you request the domain to be transferred. For all that we will add one year to the current expiry date of your domain name for no additional cost.`,
	},
	{
		question: "Can you change my DNS for me?",
		answer: `If you have purchased your domain name from us, yes we can do this for you upon request? If you didn’t purchase your domain from us, we are not able to change your nameservers since we don’t have access to the control where you have registered your domain. 
      
      Please contact the place you bought it from and provide them with the name servers in your welcome email and they should be able to make the changes for you. From most domain registrars, you can do this yourself using the company’s control panel.`,
	},
	{
		question:
			"Do you have any money back guarantee for domain transfers or what will happen if the transfer fails?",
		answer: `If you have purchased your domain name from us, yes we can do this for you upon request? If for any reason, your domain transfer fails or is cancelled, we will instantly credit your customer advance account with the complete amount that you paid for such transfer, no questions asked.`,
	},
	{
		question: "Do you host international domain names?",
		answer: `We offer hosting for ALL international domain names. Any kind of domain name can be hosted on our servers.`,
	},
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ containerClass="mb-16" menuItem={menuItem} />;
}

export default FAQS;
