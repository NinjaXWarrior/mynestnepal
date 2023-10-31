import FAQ from "@/components/reusables/FAQ";

const menuItem = [
	{
		question: "What is Shared Hosting?",
		answer:
			"Shared hosting is a type of web hosting service where multiple          websites are hosted on a single server, with each website having a         shared pool of resources like CPU, RAM, and disk space. In shared         hosting, the server resources are shared among multiple users, which         makes it a cost-effective solution for hosting websites.                 In a shared hosting environment, the web host provides a control panel       for managing the website and allows users to install web applications,         manage databases, and upload files. Nest Nepal is responsible for managing         the server and ensuring that it is running smoothly.          Shared hosting is best suited for small to medium-sized websites that don't        require a lot of server resources or specialized configuration. It's also         a good option for users who don't have technical expertise or don't want        to deal with the complexities of managing a server.         However, shared hosting may not be suitable for websites that have high         traffic or require a lot of server resources, as the performance may be         affected by other websites on the same server. In addition, there may be         security concerns as multiple websites are hosted on the same server, and         a security breach in one website can affect others.         Overall, shared hosting is an affordable and convenient solution for hosting        small to medium-sized websites that don't require high performance or specialized      configurations.",
	},
	{
		question: "How fast my site will be?",
		answer:
			"The speed of your website on a shared hosting plan depends on various          factors such as the resources allocated to your website, the number of         websites sharing the same server resources, and the optimization of         your website.        Generally, shared hosting plans offer limited resources, such as CPU, RAM,        and storage, which are shared among multiple websites hosted on the same        server. This can result in slower website loading times, especially during        peak traffic periods when the server resources are under heavy load.        However, Nest Nepal offer optimized shared hosting plans that use caching,        content delivery networks (CDNs), and other performance-enhancing technologies        to improve the speed and reliability of websites hosted on their servers.          In summary, the speed of your website on a shared hosting plan can vary        depending on the plan you choose at Nest Nepal, and the optimization of        your website. Nest Nepal offers reliable server performance and take steps      to optimize your website's speed and performance.",
	},
	{
		question: "My Site Shows HTTP, How can I solve it ?",
		answer:
			"There are several reasons why your website might be showing HTTP instead of HTTPS. Here are some common reasons and their solutions:         Incorrect URL: Check if the URL is correct. It is possible that you typed the website URL incorrectly, leaving out or adding an additional number, letter or symbol. If you have tried both a page refresh and double-checked everything is spelled correctly, clearing your cache is the next best step.         SSL Certificate: If you have an SSL certificate, make sure it is installed correctly. If it is not installed correctly, your website will not be able to use HTTPS. You can check if your SSL certificate is installed correctly by using an SSL checker tool.           Mixed Content: If your website has mixed content, it will not be able to use HTTPS. Mixed content is when your website has both HTTP and HTTPS content. You can check if your website has mixed content by using a mixed content checker tool.            Redirects: If your website has redirects, make sure they are set up correctly. If they are not set up correctly, your website will not be able to use HTTPS. You can check if your redirects are set up correctly by using a redirect checker tool.",
	},
	{
		question: "What are the features of Shared Hosting?",
		answer:
			"Shared hosting is a type of web hosting where multiple websites share a single server and its resources. Here are some features of shared hosting:           Low cost: Since multiple users share the resources, the operating costs are divided among them, making Shared Hosting the most affordable type of hosting.             Beginner-friendly: This type of hosting is suited for newbies who wish to build their online presence but have limited knowledge or technical expertise with server maintenance.        Economical and practical: Shared hosting is economical and practical for small businesses and individuals who do not require a lot of resources.        Easy to upgrade: Shared hosting is easy to upgrade to a higher plan as your website grows.         Disk space and traffic: Shared hosting providers offer disk space and traffic as the most basic features.         Uptime: Uptime is the time when your website works online and when users can access the site without any problems.            Support: Support is extremely important when it comes to web hosting. Nest Nepal offer great support to their customers.          ",
	},
	{
		question: "What are the available Shared Hosting plans?",
		answer:
			"Our Shared Hosting Plans are available in 3 variants - Student's hub, Developer's Hub, and Corporate hub. All Shared Hosting plans include Unlimited nvme-SSD Storage, Scalability, Unlimited Addon & Subdomain, and Free SSL Certificate. Depending on the plan you choose you can also get additional features and benefits like Domain Privacy, CDN, Access Control, WordPress Cache Optimization, Free Website Builder, Terminal access and Multi-Server Management.",
	},
	{
		question: "What are the benefits of Shared Hosting?",
		answer:
			"Here are some benefits of shared hosting:       Cost-effective: Shared hosting is very affordable since the web hosting server and maintenance costs are reduced in shared hosting as the disk space, bandwidth, and other resources are shared among many people.      Flexibility: Shared hosting providers offer scalable plans, enabling you to upgrade resources and features as the website grows.         No bandwidth limitations: Nest Nepal offer unlimited bandwidth, which means that you can have as many visitors as you want without worrying about exceeding your bandwidth limit.         Easy to self-manage without technical expertise: Nest Nepal usually offer a control panel, helping you easily set up and manage websites. With shared hosting, the Nest Nepal technical teams handles the technical aspects, including server maintenance tasks such as software installation and updates.          Host multiple domains: Shared hosting allows you to host multiple domains on a single account.          Professionally managed: Nest Nepal offer professional management of your website, including security, backups, and updates.         Ability to host dynamic websites: Nest Nepal offer support for dynamic websites, including PHP, MySQL, and other programming languages such as Python, Javascript, Ruby, etc.         Built-in cPanel: Nest Nepal offer a built-in cPanel, which is a web-based control panel that allows you to manage your website, email, and other services.",
	},
	{
		question: "What is the difference between Shared vs VPS Hosting?",
		answer:
			"Here are some differences between Shared vs VPS Hosting:         Resources: The primary difference between a VPS and a Shared Hosting plan is that a VPS has resources that are allocated specifically for your account, whereas a Shared account shares all the server resources with other users.          Customization: Shared hosting provides a package that is already configured and ready to use, limiting your customization options, whereas VPS allows you to configure it however you want.         Technical Knowledge: VPS setup requires some technical knowledge, it may not be the best option for beginners.          Performance: VPS hosting is a more premium option, with the ability for greater customization and increased performance. Shared hosting is usually the cheapest option but comes with limited bandwidth, administration, and performance capabilities.          ",
	},
	{
		question: "What is Entry Process in cPanel ?",
		answer:
			"An “Entry Process” is how many PHP scripts you have running at a single time. If you log into cPanel, you will see on the left-hand side “Entry Processes” with a number. Entry processes are the number of PHP scripts, cron jobs, and shell sessions running at a single time. The number of PHP scripts that can be implemented depends on the shared hosting platform you are hosted on.",
	},
	{
		question: "What is Physical & Virtual RAM ?",
		answer:
			"Physical RAM is the actual memory installed on the server hardware. Virtual RAM is the amount of memory that the operating system can allocate from the hard drive to use as RAM. Physical RAM is the amount of memory that is installed on the server, while virtual RAM is the amount of memory that is allocated to a specific user.",
	},
];

function FAQS() {
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
