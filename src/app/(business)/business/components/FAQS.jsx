import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question:
        "What is business hosting, and how is it different from other hosting plans?",
      answer: `Business hosting works differently from regular plans. Basically gives companies what they need for heavier demands. More advanced tools under the hood, faster performance overall, plus way more storage and power than standard setups provide.`,
    },
    {
      question: "Why is business hosting important for my company's website?",
      answer: `Business websites need reliable hosting to function right. Faster loading speeds keep people from leaving your page too soon. Better security features help stop hackers or data leaks. All these factors work together to make your company look more professional online.`,
    },
    {
      question: "What features should I look for in a business hosting plan?",
      answer: `When picking hosting for a business site there's key things people usually check first off. Dedicated resources keep your site from getting slowed down by other users on shared servers. Security stuff needs proper SSL certificates and regular malware scans at minimum Scalability matters when you suddenly get more traffic than expected so your site doesn't crash Support teams should answer tickets fast through live chat or phone 24/7 Performance tools like caching plugins or CDN setups help pages load quicker even during busy times.`,
    },
    {
      question:
        "Can I upgrade from a shared hosting plan to a business hosting plan?",
      answer: `Yes, We Nest Nepal allows seamless upgrades from shared hosting to business hosting as your website grows.`,
    },
    {
      question:
        "How does business hosting contribute to website performance and speed?",
      answer: `Business hosting boosts website speed through specific features. You get stuff like dedicated server resources that aren't shared with other sites. Faster hardware gets thrown into the mix too, which cuts down load times by default. Then there's the optimized setups they use behind the scenes. Configurations get tweaked specifically for performance needs, you know. All these pieces work together to make pages load quicker than basic hosting options would allow. Less waiting around for visitors means they stick around longer on the site. Technical stuff matters here but ends up showing in real-world results. Faster pages, better user experience overall.`,
    },
    {
      question:
        "Is business hosting suitable for e-commerce websites and online stores?",
      answer: `Yes, People wonder if business hosting works for online stores these days. Turns out it's pretty much built for that sort of thing. You get the performance side covered, which matters when customers are hitting that checkout button over and over. Security-wise, it's got what you need to keep transactions locked down tight. No surprises there really. Stores need both those things running smoothly, and this setup delivers without getting too fancy about it.`,
    },
    {
      question:
        "What security measures are included in business hosting packages?",
      answer: `Business hosting setups usually bundle security stuff together. Most plans include SSL certificates for starters, you know. Firewalls get put in place to block sketchy traffic before it hits your site. There’s malware scanning running in the background most times. They’ll check files automatically every few hours or whatever. Regular backups are part of the package too, keeping copies stashed somewhere safe in case things go sideways. Pretty standard features these days for any company-grade hosting service honestly.`,
    },
    {
      question:
        "Can I host multiple domains under a single business hosting account?",
      answer: `Yeah, Nest Nepal's business hosting plans do let you run multiple domains on one account if you go with their business tier packages. Basically you can set up several websites under a single login dashboard thing without needing separate setups for each domain or anything like that. Makes managing everything way simpler in practice once it's all configured properly from what users have mentioned before anyway.`,
    },
    {
      question:
        "How does business hosting support scalability for growing businesses?",
      answer: `Business hosting does the scaling thing. You know how companies grow and suddenly need more server power or storage space. These plans let you bump up resources with a couple clicks when traffic spikes hit. They're built for that expansion phase where your site starts getting serious attention. And if things really take off, upgrading doesn't mean starting from scratch or dealing with downtime nightmares. The setup kind of grows with your operation rather than boxing you into fixed limits from day one.`,
    },
    {
      question:
        "Are there any specific technical requirements for choosing a business hosting plan?",
      answer: `Requirements can change between setups. But companies need to look at server speed first. How fast it handles tasks matters a lot. Then there's storage space for files and data backups. Bandwidth plays into how many users or devices can connect without slowdowns. Oh and whether the system can actually run specific apps they're using. Those factors all impact day-to-day operations pretty hard if ignored.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
