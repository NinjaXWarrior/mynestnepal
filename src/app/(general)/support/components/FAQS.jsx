import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  const menuItem = [
    {
      question: "What Is Shared Hosting?",
      answer: `A shared web hosting service is one in which several websites are hosted on a single web server that is linked to the Internet. Since the total cost of server servicing is distributed over multiple clients, this is usually the most cost-effective hosting choice.`,
    },
    {
      question: "What Payment Method Do You Accept ?",
      answer: `We accept almost every payment method available locally. Here are some major payment method listed: Credit/Debit cards, PayPal, Esewa, Khalti, IMEPay, Fonepay, Cellpay & Bank Transfer (Only for Nepal)`,
    },
    {
      question: "What Actually Is Domain Name?",
      answer: `On the Internet, a domain name is an identifier string that specifies a sphere of administrative power, authority, or control. Domain names are used in a variety of networking contexts as well as for application-specific naming and addressing.`,
    },
    {
      question:
        "Do I Need To Purchase An Additional SSL Certificate For HTTPS ?",
      answer: `No, Since SSL are standard on all plans, You do not need to purchase any kind of additional SSL Certificates However you can look after them if you'd like to Get a Premium SSL instead of Free one.`,
    },
  ];
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
