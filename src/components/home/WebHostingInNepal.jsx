import { poppinsfont } from "../font/poppins";
import { sourceserifprofont } from "../font/sourceserifpro";
import PriorityCard from "../reusables/home/priorityCard";
import Image from "next/image";

function WebHostingInNepal() {
  return (
    <section class="px-4 lg:px-16 mt-10">
      <div class="container flex flex-col items-center justify-center">
        {/* <p
          class={
            "text-center md:text-xl font-[500] " + poppinsfont
          }
        >
          Best Hosting Company with a Decade of &nbsp;
          <span class="text-[#00b67a]">Expertise.</span>
        </p> */}

        <p
          class={
            "text-center font-[700] text-4xl md:text-5xl mt-5 text-[#242424] leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Best Hosting Company with a Decade of{" "}
          <span className="text-[#1818B3]">Expertise.</span>
        </p>

        <div
          className={
            "mt-3 text-[#424B57] font-[400] text-[18px] max-w-[800px] text-center mb-5 w-full " +
            poppinsfont
          }
        >
          The most loved Domain and Hosting choice for over 2 thousands Websites
          in Nepal.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-8 mt-8">
          <div
            className={
              "p-8 rounded-[16px] flex flex-row flex-wrap " + poppinsfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image src="/images/hero/wh1.png" alt="" height={52} width={52} />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <div className="font-[600] text-[18px] text-[#242424]">
                  Priority Support
                </div>
                <div className="text-[#393939] font-[400] mt-3">
                  Our Agents are always up for you. No Matter whether the issue
                  is on our end or your end, We take it seriously and prioritize
                  your issue.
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
              <Image src="/images/hero/wh2.png" alt="" height={52} width={52} />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <div className="font-[600] text-[18px] text-[#242424]">
                  Light-Speed Web Server
                </div>
                <div className="text-[#393939] font-[400] mt-3">
                  Our Agents are always up for you. No Matter whether the issue
                  is on our end or your end, We take it seriously and prioritize
                  your issue.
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
              <Image src="/images/hero/wh3.png" alt="" height={52} width={52} />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <div className="font-[600] text-[18px] text-[#242424]">
                  Free SSL Certificate
                </div>
                <div className="text-[#393939] font-[400] mt-3">
                  Our Agents are always up for you. No Matter whether the issue
                  is on our end or your end, We take it seriously and prioritize
                  your issue.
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
              <Image src="/images/hero/wh4.png" alt="" height={52} width={52} />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <div className="font-[600] text-[18px] text-[#242424]">
                  Daily Backup
                </div>
                <div className="text-[#393939] font-[400] mt-3">
                  Our Agents are always up for you. No Matter whether the issue
                  is on our end or your end, We take it seriously and prioritize
                  your issue
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-16 2xl:gap-16 my-16">
          <PriorityCard
            title="priority support"
            des="Our Agents are always up for you. No Matter the issue is on our end or your end, We take it seriously and prioritize your issue."
          >
            <Image
              src="/images/home/support.png"
              alt=""
              height={100}
              width={100}
            />
          </PriorityCard>
          <PriorityCard
            title="Litespeed Web Server"
            des="The Industry Standard, leading high-performance, high-scalability web server from LiteSpeed technologies."
          >
            <Image
              src="/images/home/plane.png"
              alt=""
              height={100}
              width={100}
            />
          </PriorityCard>
          <PriorityCard
            title="Free SSL Certificate"
            des="Powered by Let's Encrypt, each SSL Certificate provided helps secure the connection between your websites and your visitors."
          >
            <Image src="/images/home/ssl.png" alt="" height={100} width={100} />
          </PriorityCard>
          <PriorityCard
            title="Daily Backup"
            des="We do take Regular Backups of your cPanel account. Ever messed up your site ? Generate a Support ticket and get a Link to Download your Backup file."
          >
            <Image
              src="/images/home/backup.png"
              alt=""
              height={100}
              width={100}
            />
          </PriorityCard>
        </div> */}
        {/* <img
          src="/images/professional-services/kathmandu.png"
          alt="Nest Nepal"
          class="mx-auto pt-10"
          loading="lazy"
        /> */}
      </div>
    </section>
  );
}

export default WebHostingInNepal;
