import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
function DomainRegistration() {
  const features = [
    {
      title: "Diverse Domain Extensions",
      desc: "Gain access to a wide array of domain extensions, like .edu, .com, and .net, offering versatility for your website's identity and purpose.",
      img: "/images/domains/globe.svg",
    },
    {
      title: "Easy Registration Process",
      desc: "Streamlined registration process for hassle-free acquisition of domain names, ensuring quick setup for your website.",
      img: "/images/domains/pencil.svg",
    },
    {
      title: "DNS Management Tools",
      desc: "Robust DNS management tools to configure domain settings, like MX records and CNAMEs, ensuring smooth website operation.",
      img: "/images/domains/dns.svg",
    },
    {
      title: "Privacy Protection",
      desc: "Protect personal information with WHOIS privacy features, shielding domain owner details from public view to enhance security and privacy.",
      img: "/images/domains/lock.svg",
    },
    {
      title: "Renewal Reminders",
      desc: "Automated renewal reminders to ensure uninterrupted domain ownership, preventing accidental expiration and potential loss of online identity.",
      img: "/images/domains/bell.svg",
    },
    {
      title: "24/7 Support",
      desc: "24/7 customer support to address any domain-related queries or issues, ensuring continuous assistance for smooth online operations.",
      img: "/images/domains/support.svg",
    },
  ];
  return (
    <div className="container">
      <div className="p-6 text-center">
        <div className="py-8">
          <h2
            className={
              "text-4xl font-[700] text-[#242424] leading-[48px] " +
              montserratfont
            }
          >
            Domain Registration Made Easy.
          </h2>
          <p
            className={
              "font-[400] text-lg leading-7 text-[#242424] mt-2 mb-6 " +
              poppinsfont
            }
          >
            Choose the perfect domain name for your business and stand out
            online!
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-6  ">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#FBFBFB]  flex flex-col items-center justify-center border border-[#F2F2F2] rounded-lg pb-12 p-6 shadow-sm hover:scale-[1.03] duration-300 transition-all ease-in-out hover:shadow-md "
            >
              <div>
                <div className="py-8">
                  <Image
                    src={feature.img}
                    alt={feature.title}
                    width={76}
                    height={76}
                    className="mx-auto mb-3"
                  />
                </div>
                <h3
                  className={
                    "text-lg tracking-wide leading-6 font-[600] text-[#242424] " +
                    dmsansfont
                  }
                >
                  {feature.title}
                </h3>
                <p
                  className={
                    "text-[#707070] font-[400]  text-lg max-w-72  leading-6 my-2 " +
                    dmsansfont
                  }
                >
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DomainRegistration;
