import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const page = () => {
  return (
    <div className="container py-12">
      <div className="flex flex-col items-center justify-center gap-3 sm:gap-5 pb-12">
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl lg:text-4xl leading-[44px] lg:leading-[50px] text-[#242424] text-center max-w-4xl " +
            montserratfont
          }
        >
          What’s so Great about our Zoho Mail Service?
        </h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] " +
            poppinsfont
          }
        >
          Explore these features with every Zoho Mail plan.
        </h3>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="grid grid-rows-2 gap-6">
          <div className="flex flex-col justify-center bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
            <div className="flex flex-col sm:flex-row gap-6 p-4">
              <Image
                src="/images/optimized/zohomail/grid1.png"
                height={95}
                width={106}
                alt="Team Collaboration Tools"
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] " +
                    poppinsfont
                  }
                >
                  Team Collaboration Tools
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-6 text-[#393939] " +
                    dmsansfont
                  }
                >
                  Use Streams for email-based discussions.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
            <div className="flex flex-col sm:flex-row gap-6 p-4">
              <Image
                src="/images/optimized/zohomail/gridd2.png"
                height={108}
                width={106}
                alt="Advanced Spam Protection"
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] " +
                    poppinsfont
                  }
                >
                  Advanced Spam Protection{" "}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-6 text-[#393939] " +
                    dmsansfont
                  }
                >
                  Manage emails, events, and tasks from one unified platform.{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
          <div className="flex flex-col justify-center items-start sm:items-center p-6">
            <Image
              src="/images/optimized/zohomail/grid3.png"
              height={253}
              width={224}
              alt="Custom Domain Email"
            />
            <div className="flex flex-col justify-center">
              <p
                className={
                  "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] text-left  sm:text-center pt-1 " +
                  poppinsfont
                }
              >
                Custom Domain Email{" "}
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base leading-6 text-[#393939] text-left sm:text-center max-w-[487px] " +
                  dmsansfont
                }
              >
                Create professional business email addresses using your domain
                name.{" "}
              </p>
            </div>
          </div>
        </div>

        <div className="">
          <div className="flex flex-col bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
            <div className="flex flex-col justify-center items-start sm:items-center p-6">
              <Image
                src="/images/optimized/zohomail/grid4.png"
                height={363}
                width={350}
                alt="Offline Access & Mobile Support"
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] text-left sm:text-center pt-1 " +
                    poppinsfont
                  }
                >
                  Offline Access & Mobile Support{" "}
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-6 text-[#393939] text-left sm:text-center max-w-[487px] " +
                    dmsansfont
                  }
                >
                  Stay connected with Zoho Mail’s mobile apps and offline email
                  access.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-rows-2 gap-6">
          <div className="flex flex-col justify-center bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
            <div className="flex flex-col sm:flex-row gap-6 p-4">
              <Image
                src="/images/optimized/zohomail/grid5.png"
                height={101}
                width={98}
                alt="Calendar, Tasks & Notes"
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] " +
                    poppinsfont
                  }
                >
                  Calendar, Tasks & Notes
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-6 text-[#393939] " +
                    dmsansfont
                  }
                >
                  Manage emails, events, and tasks from one unified platform.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border border-[#F3F3F3]">
            <div className="flex flex-col sm:flex-row gap-6 p-4">
              <Image
                src="/images/optimized/zohomail/grid6.png"
                height={129}
                width={105}
                alt="Ad-Free & Secure Email "
              />
              <div className="flex flex-col justify-center">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl leading-8 text-[#0E0E0E] " +
                    poppinsfont
                  }
                >
                  Ad-Free & Secure Email 
                </p>
                <p
                  className={
                    "font-[300] text-sm sm:text-base leading-6 text-[#393939] " +
                    dmsansfont
                  }
                >
                  Manage emails, events, and tasks from one unified platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
