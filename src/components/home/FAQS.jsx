import dynamic from "next/dynamic";
// import FAQ from "../reusables/FAQ";

const FAQ = dynamic(() => import("../reusables/FAQ"), {
	ssr: false,
  });

function FAQS() {
	const menuItem = [
    {
      question: "What services does Nest Nepal offer?",
      answer: `Nest Nepal provides a comprehensive suite of digital solutions, including:
	  <br><strong>Web Hosting:</strong> Shared, Cloud, WordPress, eCommerce, and Reseller Hosting.<br>
	  <strong>VPS Hosting:</strong> Scalable and secure virtual private servers.<br> 
	  <strong>Domain Services:</strong> Domain registration and management.<br>
	   <strong>Email & Productivity Tools:</strong> Google Workspace, Microsoft 365, Zoho Mail, and Zoho Workplace.<br>
	    <strong>CRM Solutions:</strong> Zoho CRM and Bigin by Zoho CRM.<br>
		 <strong>Cloud Services:</strong> Amazon Web Services (AWS) and Google Cloud Console.<br>
		 <strong>Software Integrations:</strong> Adobe Creative Cloud and Zoom for collaboration and creativity.`,
    },
    {
      question: "Which hosting plan is suitable for my needs?",
      answer: `The ideal hosting plan depends on your specific requirements:
	   <br><strong>Shared Hosting:</strong> Best for personal blogs and small websites.<br>
	  <strong>Cloud Hosting:</strong> Suitable for growing businesses needing scalability.<br> 
	  <strong>WordPress Hosting:</strong> Optimized for WordPress websites with enhanced performance.<br>
	   <strong>eCommerce Hosting:</strong> Designed for online stores requiring secure transactions.<br>
	    <strong>VPS Hosting: </strong> Ideal for websites needing dedicated resources and greater control.
<br>`,
    },
    {
      question: "Do you offer domain registration services?",
      answer: `Yes, Nest Nepal provides domain registration services. You can search for and register your desired domain names directly through our platform, ensuring a seamless process.`,
    },
    {
      question: "Are SSL certificates included with hosting plans?",
      answer: `Absolutely! All our hosting plans come with free SSL certificates, ensuring secure data transmission and enhancing your website's credibility.`,
    },
    {
      question: "Can I migrate my existing website to Nest Nepal?",
      answer: `Yes, we offer free website migration services. Our technical team will handle the entire migration process, ensuring minimal downtime and a smooth transition.`,
    },
    {
      question: "What kind of customer support is available?",
      answer: `Nest Nepal provides 24/7 customer support through live chat, email, and phone. Our dedicated support team is always ready to assist you with any queries or issues.`,
    },
    {
      question: "Is it possible to upgrade my hosting plan later?",
      answer: `Yes, our hosting plans are scalable. You can upgrade or downgrade your plan at any time to accommodate your website's evolving needs.`,
    },
    {
      question: "Do you support CMS platforms like WordPress?",
      answer: `Certainly! Our hosting environment is optimized for popular CMS platforms such as WordPress, Joomla, and Drupal, ensuring optimal performance and security.`,
    },
    {
      question: "What is your uptime guarantee?",
      answer: `We guarantee a 99.9% uptime for all our hosting services, ensuring your website remains accessible to visitors around the clock.`,
    },
    {
      question: "Are there any hidden fees in your hosting plans?",
      answer: `No, Nest Nepal believes in transparent pricing. All costs are clearly outlined during the signup process, with no hidden charges.`,
    },
    {
      question: "What email solutions do you offer?",
      answer: `We provide a range of email solutions to suit different business needs:<br>
	  <b>Google Workspace:</b> Professional email and collaboration tools.<br>
	  <b>Microsoft 365:</b> Cloud-based productivity and email services.<br>
	  <b>Zoho Mail:</b> Secure and ad-free email hosting.
	  <br>
	  <b>Zoho Workplace:</b> Integrated suite of productivity applications.`,
    },
    {
      question: "Do you offer CRM solutions?",
      answer: `We offer CRM solutions to help manage customer relationships effectively:<br>
	  <b>Zoho CRM:</b> Comprehensive customer relationship management platform.
	  <br>
	  <b>Bigin with Zoho CRM:</b> Simplified CRM solution for small businesses.
,`,
    },
    {
      question: "Can I integrate cloud services like AWS or Google Cloud?",
      answer: `Absolutely! We provide integration and support for cloud services such as Amazon Web Services (AWS) and Google Cloud Console, enabling you to leverage powerful cloud computing resources.`,
    },
    {
      question:
        "Do you provide software integrations for collaboration and creativity?",
      answer: `Yes, we offer software solutions to enhance collaboration and creativity:<br>
	   <b>Adobe Creative Cloud:</b> Access to a suite of creative applications.
	  <br>
	  <b>Zoom:</b> Video conferencing and communication platform.`,
    },
    {
      question: "How can I contact Nest Nepal for support or inquiries?",
      answer: `You can reach us through the following channels:<br>
	  <b>Phone:</b>  +977-9815-1111-99 (Sun-Fri, 8:00 AM - 5:00 PM)
	  <br>
	  <b>Email:</b> support@nestwebhost.com
	  <br>
	  <b>Live Chat:</b> Available on our website for instant assistance.`,
    },
  ];
	return <FAQ menuItem={menuItem} />;
}

export default FAQS;
