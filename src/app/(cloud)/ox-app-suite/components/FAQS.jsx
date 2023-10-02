const menuItem = [
	{
		question: "What apps are included in OX App Suite?",
		answer:
			"All OX App Suite plans include access to Webmail, Calendar, Tasks and Address Book. The Productivity package adds OX Drive and OX Documents  (Text, Spreadsheets and Presentations).",
	},
	{
		question: "Can I add outside email accounts to OX App Suite?",
		answer:
			"Yes, OX App Suite supports connecting all external IMAP email accounts including popular providers such as Gmail, Yahoo and Outlook.com. Simply  add your email address and password into App Suite and any email sent to      those accounts will appear in your App Suite Interface.",
	},
	{
		question:
			"Can I sync calendar and contacts between OX App Suite and my mobile  device?",
		answer:
			"Yes, OX App Suite fully supports CalDAV and CardDAV. And for Android users, syncing is easy via our dedicated Android Sync App.",
	},
	{
		question: "Will OX App Suite work on my device?",
		answer:
			"App Suite works seamlessly with most native desktop and mobile email      clients.",
	},
	{
		question: "Are there any hidden charges for Nest Nepal Customers?",
		answer:
			"Since We are a VAT registered company, We only charge 13% VAT as an extra      amount. Beside these, There are no Hidden or Extra Costs. That’s why we’re      called as Best Web Hosting Company in Nepal.",
	},
	{
		question: "Does OX App Suite protect against Spam and Viruses?",
		answer:
			"Yes! OX App Suite uses proprietary technology as well as partnerships with    well-established vendors in the Anti-Spam industry to keep your inbox as  clean and safe as possible.",
	},
];
import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
