// import SecureSectionReusable from "@/components/reusables/SecureSectionResuable";

// const whoisData = [
//   {
//     imgSrc: "/images/optimized/whois/eye.png",
//     question: "Why is WHOIS Important, and Who Can Use It?",
//     answer:
//       "WHOIS is a very important method by which one can get details about domain ownership and registration status. It could be a businessman checking out a domain or a buyer intending to buy a website, even someone who has to resolve legal issues regarding trademarks: WHOIS always provides transparency. This will also play a very critical part in making smooth transitions between domain buyers and sellers, respectively. A very simple WHOIS lookup service has been provided for you at Nest Nepal to collect the right and timely details about any domain. ",
//   },
//   {
//     imgSrc: "/images/optimized/whois/search.png",
//     question: "How to Use WHOIS Lookup Tool at Nest Nepal?",
//     answer:
//       "Using the WHOIS lookup tool at Nest Nepal is simple and efficient. You only need to enter the name of your desired domain into the search bar, and you will instantly get aUsing the WHOIS lookup tool at Nest Nepal is simple and efficient. You only need to enter the name of your desired domain into the search bar, and you will instantly get answers to the common questions like whether the domain is registered, who the current owner is, and when the domain registration will expire. This tool will also help you to identify whether the domain is transferable or renewable. At Nest Nepal, we aim to simplify the process of gathering domain-related information to support your goals. ",
//   },
//   {
//     imgSrc: "/images/optimized/whois/tick.png",
//     question: "How Does WHOIS Help Protect Your Online Presence?",
//     answer:
//       "WHOIS doesn’t just provide transparency; it, in fact, highlights the importance of safeguarding your sensitive information. If you register a domain without privacy, your contact details such as your name, email, and phone number may become publicly available. Nest Nepal offers domain privacy protection services to make sure your personal information remains secure. These privacy protection services not only save you from unwanted spam and fraud but also provide an extra layer of protection for your online presence. ",
//   },
//   {
//     imgSrc: "/images/optimized/whois/pen.png",
//     question: "What Can I Do If My Desired Domain Is Already Taken?",
//     answer:
//       "If the domain you like has already been taken, don't worry. Nest Nepal offers practical solutions, such as helping you to contact the current domain owner for a possible sale or be suggested with alternate domain names for your brand. Our experts can also guide and assist in getting a new domain name, whether it is through the transfer process or just by suggesting creative new domain extensions that will give you your desired online identity. With Nest Nepal, you’ll always have options to secure the perfect domain for your website. ",
//   },
// ];
// const features = [
//   {
//     title: "Global edge network with response times less than 100ms.",
//   },
//   {
//     title: "Full-page caching at the edge for instant delivery.",
//   },
//   {
//     title: "Cloudflare Enterprise CDN & WAF included.",
//   },
// ];
// function WhoIs({ bgColor }) {

//   return (
//     <div className="container flex flex-col lg:flex-row gap-12.5 2xl:gap-22 justify-between items-start my-[1rem]">
//       <SecureSectionReusable
//         list={features}
//         link={"#"}
//         linkShow={false}
//         image={"/images/optimized/whois/whatiswhois.png"}
//         title={
//           "What is WHOIS?"
//         }
//         content={
//           "WHOIS is the acronym for 'who is' but is actually a protocol doing database queries regarding records of internet resources, such as IP addresses and domain names. The output of this protocol is in plain text. It was first described in a draft by the Internet Society, as its current version appears in RFC 3912."
//         }
//         btnShow={true}
//         btn_link={"/web-hosting/#plans"}
//         btnText="Learn More"
//       />
//     </div>
//   );
// }

// export default WhoIs;


import React from 'react';
import { Check } from 'lucide-react';
import Image from 'next/image';

function DomainFeaturesSection() {
  return (
    <div className="w-full  flex items-center justify-center py-16 px-6 ">
      <div className="container w-full grid grid-cols-1 lg:grid-cols-2 gap-12 2xl:gap-16 items-center">
        
        {/* Left Side: Mockup Image Content */}
        <div className="relative flex justify-center lg:justify-start">
         <Image
         src={"/revamp/whois/left.webp"}
         height={900}
         width={1200}
         alt='who is lookup'
         />
        </div>

        {/* Right Side: Text & Features Content */}
        <div className="flex flex-col items-start ">
          {/* Tag Pill */}
          <span
          style={{
            background:"linear-gradient(94deg, #89BFFF 0%, #E6F2FF 20%, #EBF4FF 80%, #89BFFF 100%)"
          }}
          className=" text-[#1A326D] text-[14px] font-semibold px-4 py-1.5 rounded-full  mb-5">
            Web Hosting
          </span>

          {/* Main Heading */}
          <h2 className="text-[#1A1A1A] text-[36px] md:text-[40px] font-bold tracking-tight leading-[115%] mb-6">
            Best domain Nest Nepal
          </h2>

          {/* Paragraph description */}
          <p className="text-[#1A1A1A] text-[18px] leading-relaxed mb-8 font-normal">
            Switching to UltaMail is simple. Our migration tool works with any provider 
            and securely copies all your emails and folders in just a few steps, so you 
            can keep working without interruptions. If you need help at any point, our 
            support team is ready to assist.
          </p>

          {/* Checklist */}
          <div className="space-y-4 w-full mb-10">
            {[1, 2, 3].map((_, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0">
                  <Check className="w-[18px] h-[18px] text-[#1D61E2]" strokeWidth={3} />
                </div>
                <p className="text-[#3A3A3A] text-[14.5px] font-medium">
                  Contrary to popular belief, Lorem Ipsum is not simply random text.
                </p>
              </div>
            ))}
          </div>

          {/* Action Button */}
          <button className="bg-[#16388A] hover:bg-[#0F2968] text-white font-medium text-[14px] px-7 py-3.5 rounded-md transition-colors shadow-xs">
            Check Plans
          </button>
        </div>

      </div>
    </div>
  );
}

export default DomainFeaturesSection;
