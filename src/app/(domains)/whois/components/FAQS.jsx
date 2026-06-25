import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What kind of information does WHOIS show?",
      answer: `WHOIS displays the domain owner's name, admin contact emails, server registrar, registration dates, expiration timelines, and nameservers`,
    },
    {
      question: "Where does WHOIS data come from?",
      answer: `The information comes directly from central TLD registry databases where domain registrars upload client records during registration`,
    },
    {
      question: "How does the WHOIS lookup system work?",
      answer: `The WHOIS lookup system works by opening a port 43 network connection to query official ICANN-regulated global registries for raw server records.`,
    },
    {
      question: "How accurate is the WHOIS data displayed?",
      answer: `The data is highly accurate as it shows real-time records updated directly by official domain registrars under global ICANN regulations.`,
    },
    {
      question: "Is my personal information safe on WHOIS?",
      answer: `If you register a global domain through Nest Nepal without ID protection, your basic registration details will be visible to the public.`,
    },
    {
      question:
        "What is WHOIS Privacy or ID Protection?",
      answer: `It is a security feature that replaces your private contact data with generic proxy records to block automated spammers and cyber hackers`,
    },
  ];
  return <FAQ menuItem={menuItem} containerClass={"pt-0"} />;
}

export default FAQS;
