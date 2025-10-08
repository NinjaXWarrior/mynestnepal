// import dynamic from "next/dynamic";
import FAQ from "../reusables/FAQ";

// const FAQ = dynamic(() => import("../reusables/FAQ"), {
//   ssr: false,
// });

function FAQS() {
  const menuItem = [
    {
      question: "What is Web Hosting?",
      answer: `Web hosting is basically renting a spot on the internet where your website lives. We keep your files on our servers and make sure anyone can find your site when they type in your address. Without hosting, your website is just files sitting on your computer that nobody else can see.`,
    },
    {
      question: "What types of web hosting are available at Nest Nepal?",
      answer: `We offer four different types: shared hosting (perfect if you're just starting out), reseller hosting (great if you want to start your own hosting business), cloud hosting (your site lives across several servers), and VPS hosting (you get your own dedicated space). Just pick whatever fits your situation.`,
    },
    {
      question: "What is VPS Hosting?",
      answer: `VPS hosting gives you your own dedicated chunk of server power. Think of it like this - instead of sharing a cramped dorm room with three roommates, you get your own apartment with better performance, tighter security, and you're in control of everything.`,
    },
    {
      question: "What is Cloud Hosting?",
      answer: `Instead of putting your website on just one server, we spread it across several. So if one server has problems, the others immediately take over. It's way more dependable and won't buckle under pressure when lots of people visit at once.`,
    },
    {
      question: "What does 99.9% uptime mean?",
      answer: `Your website stays live almost all year - we're talking maybe 8 hours total downtime in 12 months. And most of that is planned maintenance, not unexpected crashes.`,
    },
    {
      question: "Why should I choose Nest Nepal for web hosting in Nepal?",
      answer: `We're local, we're fast, and we won't break your budget. Plus, we actually answer our phones when something goes wrong. Try getting that kind of support from those big international companies.`,
    },
    {
      question:
        "Is cloud hosting better than traditional hosting for businesses in Nepal?",
      answer: `For most growing businesses? Definitely. Cloud hosting scales with you and won't collapse when you suddenly get popular. If your business matters to you online, the extra few bucks is totally worth it.`,
    },
    {
      question:
        "Can I host my Nepali business website with a .com.np domain on Nest Nepal?",
      answer: `Of course! Local domains actually help you rank better in local searches, plus customers trust you more when they see you're genuinely Nepali. We take care of all the boring paperwork and setup.`,
    },
    {
      question:
        "How fast is Nest Nepal’s web hosting for visitors inside Nepal?",
      answer: `Pretty darn fast. We use SSDs and smart caching, so pages load quickly whether someone's browsing from Pokhara or anywhere else. Speed matters and nobody waits around for slow websites anymore.`,
    },
    {
      question: "Can I migrate my existing website to Nest Nepal’s hosting?",
      answer: `Yep, and it won't cost you anything. We handle the whole transfer so smoothly that your visitors won't even realize anything happened.`,
    },
    {
      question:
        "What factors should I consider when choosing a web hosting provider?",
      answer: `Skip the flashy sales pitches. What actually matters? Will your site stay online? Does it load fast? Can you get help when you need it? That's it. Everything else is marketing fluff.`,
    },
    {
      question:
        "Can I create a custom business email (e.g., info@yourbusiness.com)?",
      answer: `Absolutely - it's included with every plan. Seriously, using Gmail for business makes you look like you're running things from your basement. Get a proper email address that matches your website.`,
    },
    {
      question:
        "Does Nest Nepal offer Google Workspace or Microsoft 365 setup?",
      answer: `We're official partners for both, so you get legitimate licenses, not some sketchy discount versions. We'll set everything up and handle renewals too.`,
    },
    {
      question:
        "What other software and cloud services does Nest Nepal provide?",
      answer: `Adobe Creative Cloud, Zoho CRM, Zoom, basically the software your business actually needs. All genuine licenses, no pirated stuff that'll cause you headaches later.`,
    },
    {
      question:
        "Are there special web hosting or VPS discounts for Dashain and Tihar?",
      answer: `Yes. Nest Nepal offers exclusive Dashain and Tihar discounts on shared hosting, VPS, and cloud hosting plans. Don’t miss the festive deals for Nepali businesses and personal websites.  `,
    },
    {
      question:
        "How do I claim Dashain or Tihar offers on hosting or software?",
      answer: `Simply select the plans marked for the festival on our website, or contact our support team to apply the Dashain/Tihar discount to your account.`,
    },
    {
      question: "Will support be available during Dashain and Tihar holidays?",
      answer: `Yes. Our 24/7 support team ensures your website, VPS, or software services stay online and secure, even during Dashain and Tihar.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
