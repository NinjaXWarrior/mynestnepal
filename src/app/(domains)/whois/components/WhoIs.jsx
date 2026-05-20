import SecureSectionReusable from "@/components/reusables/SecureSectionResuable";

const whoisData = [
  {
    imgSrc: "/images/optimized/whois/eye.png",
    question: "Why is WHOIS Important, and Who Can Use It?",
    answer:
      "WHOIS is a very important method by which one can get details about domain ownership and registration status. It could be a businessman checking out a domain or a buyer intending to buy a website, even someone who has to resolve legal issues regarding trademarks: WHOIS always provides transparency. This will also play a very critical part in making smooth transitions between domain buyers and sellers, respectively. A very simple WHOIS lookup service has been provided for you at Nest Nepal to collect the right and timely details about any domain. ",
  },
  {
    imgSrc: "/images/optimized/whois/search.png",
    question: "How to Use WHOIS Lookup Tool at Nest Nepal?",
    answer:
      "Using the WHOIS lookup tool at Nest Nepal is simple and efficient. You only need to enter the name of your desired domain into the search bar, and you will instantly get aUsing the WHOIS lookup tool at Nest Nepal is simple and efficient. You only need to enter the name of your desired domain into the search bar, and you will instantly get answers to the common questions like whether the domain is registered, who the current owner is, and when the domain registration will expire. This tool will also help you to identify whether the domain is transferable or renewable. At Nest Nepal, we aim to simplify the process of gathering domain-related information to support your goals. ",
  },
  {
    imgSrc: "/images/optimized/whois/tick.png",
    question: "How Does WHOIS Help Protect Your Online Presence?",
    answer:
      "WHOIS doesn’t just provide transparency; it, in fact, highlights the importance of safeguarding your sensitive information. If you register a domain without privacy, your contact details such as your name, email, and phone number may become publicly available. Nest Nepal offers domain privacy protection services to make sure your personal information remains secure. These privacy protection services not only save you from unwanted spam and fraud but also provide an extra layer of protection for your online presence. ",
  },
  {
    imgSrc: "/images/optimized/whois/pen.png",
    question: "What Can I Do If My Desired Domain Is Already Taken?",
    answer:
      "If the domain you like has already been taken, don't worry. Nest Nepal offers practical solutions, such as helping you to contact the current domain owner for a possible sale or be suggested with alternate domain names for your brand. Our experts can also guide and assist in getting a new domain name, whether it is through the transfer process or just by suggesting creative new domain extensions that will give you your desired online identity. With Nest Nepal, you’ll always have options to secure the perfect domain for your website. ",
  },
];
const features = [
  {
    title: "Global edge network with response times less than 100ms.",
  },
  {
    title: "Full-page caching at the edge for instant delivery.",
  },
  {
    title: "Cloudflare Enterprise CDN & WAF included.",
  },
];
function WhoIs({ bgColor }) {

  return (
    <div className="container flex flex-col lg:flex-row gap-12.5 2xl:gap-22 justify-between items-start my-[1rem]">
      <SecureSectionReusable
        list={features}
        link={"#"}
        linkShow={false}
        image={"/images/optimized/whois/whatiswhois.png"}
        title={
          "What is WHOIS?"
        }
        content={
          "WHOIS is the acronym for 'who is' but is actually a protocol doing database queries regarding records of internet resources, such as IP addresses and domain names. The output of this protocol is in plain text. It was first described in a draft by the Internet Society, as its current version appears in RFC 3912."
        }
        btnShow={true}
        btn_link={"/web-hosting/#plans"}
        btnText="Learn More"
      />
    </div>
  );
}

export default WhoIs;
