import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Image from "next/image";

function WhyNest() {
  return (
    <section class="px-4 lg:px-16 mb-20">
      <div class="container flex flex-col items-center justify-center">
        {/* <p
          class={
            "text-center md:text-xl font-[500] " + poppinsfont
          }
        >
          Best Hosting Company with a Decade of &nbsp;
          <span class="text-[#00b67a]">Expertise.</span>
        </p> */}

        <h2
          class={
            "text-center font-[700] text-4xl md:text-5xl mt-5 text-[#242424] leading-[42px] md:leading-[72px] max-w-[650px] " +
            montserratfont
          }
        >
          What makes Nest Nepal The{" "}
          <span className="text-[#1818B31F]">#1 </span>
          Choice for{" "}
          <span className="text-[#1818B31F] relative">
            You
            <div className="absolute right-0 -bottom-2">
              <Image
                src="/images/migrate/line.png"
                alt="line"
                height={100}
                width={100}
              />
            </div>
          </span>
          ?
        </h2>

        {/* <div
          className={
            "mt-3 text-[#424B57] font-[400] text-[18px] max-w-[800px] text-center mb-5 w-full " +
            poppinsfont
          }
        >
          Experience unparalleled reliability and support with Nest Nepal, where
          we tailor secure, high-performance hosting solutions specifically
          designed to fit your unique digital needs & Digital Presence.
        </div> */}

        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-8 mt-8 ">
          <div
            className={
              "p-8 rounded-[8px] flex flex-row flex-wrap hover:scale-[1.03] duration-300 transition-all ease-in-out hover:shadow-lg " +
              dmsansfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/migrate/wh1.png"
                alt="Priority Support"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h3 className="font-[600] leading-6 tracking-wider text-[18px] text-[#242424]">
                  Priority Support
                </h3>
                <div className="text-[#707070] font-[400] text-lg leading-6 mt-3">
                  Our Agents are always up for you. No Matter whether the issue
                  is on our end or your end, We take it seriously and prioritize
                  your issue.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 rounded-[8px] flex flex-row flex-wrap hover:scale-[1.03] duration-300 transition-all ease-in-out hover:shadow-lg  " +
              dmsansfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/migrate/wh2.png"
                alt="Light-speed web server"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h3 className="font-[600] leading-6 tracking-wider text-[18px] text-[#242424]">
                  Light-Speed Web Server
                </h3>
                <div className="text-[#707070] font-[400] text-lg leading-6 mt-3">
                  A web server designed for speed, efficiency, and optimized
                  performance, enhancing website loading times and user
                  experience.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 rounded-[8px] flex flex-row flex-wrap hover:scale-[1.03] duration-300 transition-all ease-in-out hover:shadow-lg  " +
              dmsansfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/migrate/wh3.png"
                alt="Free ssl Certificate"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h3 className="font-[600] leading-6 tracking-wider text-[18px] text-[#242424]">
                  Free SSL Certificate
                </h3>
                <div className="text-[#707070] font-[400] text-lg leading-6 mt-3">
                  Secure Socket Layer certificates provided at no additional
                  cost, encrypting website data and enhancing security.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 rounded-[8px] flex flex-row flex-wrap hover:scale-[1.03] duration-300 transition-all ease-in-out hover:shadow-lg  " +
              dmsansfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/migrate/wh4.png"
                alt="Scalable Solutions"
                height={72}
                width={72}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h3 className="font-[600] leading-6 tracking-wider text-[18px] text-[#242424]">
                  Scalable Solutions
                </h3>
                <div className="text-[#707070] font-[400] text-lg leading-6 mt-3">
                  Whether you're a small startup or a large enterprise, our
                  hosting solutions would be scalable to accommodate your
                  growing.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 rounded-[8px] flex flex-row flex-wrap hover:scale-[1.03] duration-300 transition-all ease-in-out hover:shadow-lg  " +
              dmsansfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/migrate/wh5.png"
                alt="Competitive Pricing"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h3 className="font-[600] leading-6 tracking-wider text-[18px] text-[#242424]">
                  Competitive Pricing
                </h3>
                <div className="text-[#707070] font-[400] text-lg leading-6 mt-3">
                  While offering premium hosting services, I would strive to
                  maintain competitive pricing to provide value for money.
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "p-8 rounded-[8px] flex flex-row flex-wrap hover:scale-[1.03] duration-300 transition-all ease-in-out hover:shadow-lg  " +
              dmsansfont
            }
            style={{ boxShadow: "0px 6px 40px 0px #00000014" }}
          >
            <div className=" basis-2/12 flex items-center justify-start">
              <Image
                src="/images/migrate/wh6.png"
                alt="Daily Backup"
                height={52}
                width={52}
              />
            </div>
            <div className="basis-10/12">
              <div className="w-full flex flex-col items-start justify-center">
                <h3 className="font-[600] leading-6 tracking-wider text-[18px] text-[#242424]">
                  Daily Backup
                </h3>
                <div className="text-[#707070] font-[400] text-lg leading-6 mt-3">
                  We offer Automated daily backups to safeguard website data and
                  ensure quick recovery in case of emergencies.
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
          
        /> */}
      </div>
    </section>
  );
}

export default WhyNest;
