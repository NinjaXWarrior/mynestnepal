import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const ZohoBenefits = () => {
  return (
    <div className="container py-12">
      <div className="flex flex-col items-center justify-center gap-3 sm:gap-5 pb-12">
        <h2
          className={
            "font-[700] text-[22px] sm:text-3xl lg:text-4xl leading-[44px] lg:leading-[50px] text-[#242424] text-center max-w-4xl " +
            montserratfont
          }
        >
          What’s So Great about our Zoho CRM plans?
        </h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] " +
            poppinsfont
          }
        >
          Get all these features with every Zoho CRM Plan.
        </h3>
      </div>
      <div className="grid gap-6 grid-cols-1 lg:grid-rows-2 lg:grid-cols-1">
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <div className="grid bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="bg-[#DBFFCD] flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/zohocrm/grid1.png"
                height={217}
                width={333}
                alt="AI & Analytics"
              />
            </div>
            <div className="p-6 flex flex-col justify-center gap-2">
              <p
                className={
                  "font-[600] text-lg sm:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                AI & Analytics
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] " +
                  dmsansfont
                }
              >
                Uncover trends and predict outcomes with Zia's AI-powered
                insights and analytics.
              </p>
            </div>
          </div>

          <div className="grid bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="bg-[#FFD4D4] flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/zohocrm/grid2.png"
                height={220}
                width={296}
                alt="Sales Force Management"
              />
            </div>
            <div className="p-6 flex flex-col justify-center gap-2">
              <p
                className={
                  "font-[600] text-lg sm:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Sales Force Management
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] " +
                  dmsansfont
                }
              >
                Automate your sales workflow to close deals faster and focus on
                building relationships.
              </p>
            </div>
          </div>

          <div className="grid bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="bg-[#D7D4FF] flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/zohocrm/grid3.png"
                height={230}
                width={366}
                alt="Performance Evaluation"
              />
            </div>
            <div className="p-6 flex flex-col justify-center gap-2">
              <p
                className={
                  "font-[600] text-lg sm:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Performance Evaluation
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] " +
                  dmsansfont
                }
              >
                Track goals and boost productivity with sales forecasting and
                territory management
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          <div className="flex flex-col bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="bg-[#C0EAFF] flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/zohocrm/grid4.png"
                height={302}
                width={570}
                alt="Easy Customization"
              />
            </div>
            <div className="p-6 flex flex-col justify-center gap-2">
              <p
                className={
                  "font-[600] text-lg sm:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Easy Customization
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] " +
                  dmsansfont
                }
              >
                Tailor Zoho CRM to your business with flexible modules, layouts,
                and workflows.
              </p>
            </div>
          </div>

          <div className="flex flex-col bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114]">
            <div className="bg-[#FFF5D3] flex justify-center md:justify-end items-center rounded-t-2xl">
              <Image
                src="/images/optimized/zohocrm/grid5.png"
                height={253}
                width={454}
                alt="3rd Party Integrations"
              />
            </div>
            <div className="p-6 flex flex-col justify-center gap-2">
              <p
                className={
                  "font-[600] text-lg sm:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                3rd Party Integrations
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] " +
                  dmsansfont
                }
              >
                Connect seamlessly with your favorite tools through powerful
                integrations with various tools.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZohoBenefits;
