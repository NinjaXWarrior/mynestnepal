const menuItem = [
	{
		question: "How does Microsoft Copilot help developers?",
		answer: `Microsoft Copilot enhances coding efficiency by offering AI-powered code suggestions for faster development. It also has automated error detection to reduce debugging time. It not only has code refactoring assistance to improve performance but even documentation generation.
		Nest Nepal provides seamless integration & support to help developers fully utilize Copilot’s capabilities.`,
	},
	{
		question: "What IDEs & tools does Microsoft Copilot support?",
		answer: `Microsoft Copilot is compatible with Visual Studio Code (VS Code), GitHub Codespaces, JetBrains IDEs like IntelliJ IDEA & PyCharm, and even AI-enabled development environments like Neovim.`,
	},
	{
		question: "Can Microsoft Copilot replace programmers?",
		answer: ` No, Microsoft Copilot is not designed to replace programmers. Instead, it acts as a coding assistant that helps developers write code faster and more efficiently.
		Copilot mainly automates repetitive tasks, but the creativity, decision-making, and problem-solving required in programming still need human expertise.`,
	},
	{
		question: "How does Copilot work with GitHub?",
		answer: `Microsoft Copilot integrates seamlessly with GitHub by providing AI-powered code completions and suggestions directly within GitHub repositories.
		It helps developers by suggesting code snippets based on context. It has autocompleting functions and can generate and review pull requests. It also improves collaboration by enabling more efficient code sharing and version control.`,
	},
	{
		question:
			"Can Microsoft Copilot improve team collaboration in development?",
		answer: `Copilot enhances collaboration by providing real-time code suggestions in shared repositories. It can integrate seamlessly with GitHub for version control, & automate documentation.`,
	},
	{
		question: "Is Microsoft Copilot secure for enterprise development?",
		answer: ` Absolutely! Microsoft Copilot follows strict security protocols, including Role-Based Access Control (RBAC) to restrict data exposure, GDPR frameworks for data protection, and AI-driven risk analysis to prevent vulnerabilities.`,
	},
	{
		question: " Is Microsoft Copilot free for developers?",
		answer: `Microsoft Copilot is not free for all users. It offers a free trial period, but ongoing access to Copilot requires a paid subscription. Prices may vary depending on your team size and usage. 
      
        However, we at Nest Nepal offer affordable pricing plans designed to fit different developer needs, whether you're working individually or with a team.`,
	},
	{
		question:
			"How can Nest Nepal help developers integrate Microsoft Copilot?",
		answer: `Nest Nepal offers copilot setup & configuration for your preferred development environment. We also provide training for developers to maximize AI-assisted coding. There’s also 24/7 expert support to optimize workflows & ensure smooth integration.`,
	},
	
];

import FAQ from "@/components/reusables/FAQ";
import React from "react";

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
