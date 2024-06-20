import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

function EasyRegistration() {
  return (
    <section class="px-4 lg:px-16 mb-10">
      <div class="container flex flex-col items-center justify-center">
        <h2
          class={
            "text-center font-[700] text-4xl md:text-5xl mt-5 text-[#242424] leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Domain Registration in{" "}
          <span className="text-primaryBlue">Nepal is easy.</span>
        </h2>

        <div
          className={
            "mt-2 text-[#424B57] font-[400] text-[18px] max-w-[800px] text-center mb-5 w-full " +
            poppinsfont
          }
        >
          Choose the perfect domain name for your business and stand out online!
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-8 mt-8">
          <div
            className={
              "p-8 rounded-[16px] flex flex-row flex-wrap " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/domains/i1.png"
                alt="Diverse Domain Extensions"
                height={60}
                width={60}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h4 className="font-[600] text-[18px] text-[#242424]">
                  Diverse Domain Extensions
                </h4>
                <div className="text-[#393939] font-[400] mt-3">
                  Gain access to a wide array of domain extensions, like .edu,
                  .com, and .net, offering versatility for your website's
                  identity and purpose.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 rounded-[16px] flex flex-row flex-wrap " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/domains/i2.png"
                alt="Easy Registration Process"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h4 className="font-[600] text-[18px] text-[#242424]">
                  Easy Registration Process
                </h4>
                <div className="text-[#393939] font-[400] mt-3">
                  Streamlined registration process for hassle-free acquisition
                  of domain names, ensuring quick setup for your website.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 rounded-[16px] flex flex-row flex-wrap " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/domains/i3.png"
                alt="DNS Management Tools"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h4 className="font-[600] text-[18px] text-[#242424]">
                  DNS Management Tools
                </h4>
                <div className="text-[#393939] font-[400] mt-3">
                  Robust DNS management tools to configure domain settings, like
                  MX records and CNAMEs, ensuring smooth website operation.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 rounded-[16px] flex flex-row flex-wrap " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/domains/i4.png"
                alt="Privacy Protection"
                height={60}
                width={60}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h4 className="font-[600] text-[18px] text-[#242424]">
                  Privacy Protection
                </h4>
                <div className="text-[#393939] font-[400] mt-3">
                  Protect personal information with WHOIS privacy features,
                  shielding domain owner details from public view to enhance
                  security and privacy.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 rounded-[16px] flex flex-row flex-wrap " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/domains/i5.png"
                alt="Renewal Reminders"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h4 className="font-[600] text-[18px] text-[#242424]">
                  Renewal Reminders
                </h4>
                <div className="text-[#393939] font-[400] mt-3">
                  Automated renewal reminders to ensure uninterrupted domain
                  ownership, preventing accidental expiration and potential loss
                  of online identity.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 rounded-[16px] flex flex-row flex-wrap " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/hero/wh1.png"
                alt="24/7 Support"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h4 className="font-[600] text-[18px] text-[#242424]">
                  24/7 Support
                </h4>
                <div className="text-[#393939] font-[400] mt-3">
                  24/7 customer support to address any domain-related queries or
                  issues, ensuring continuous assistance for smooth online
                  operations.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EasyRegistration;
