import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";

const Functionality = () => {
  return (
    <div className="container py-12">
      <div
        className={
          "font-[700] text-[22px] sm:text-3xl md:text-4xl lg:text-[40px] sm:leading-[44px] lg:leading-[50.4px] text-[#242424] text-center pb-12 " +
          montserratfont
        }
      >
        <h2>Why Choose Google Cloud Console?</h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] pt-3 sm:pt-5 " +
            poppinsfont
          }
        >
          Experience these features with our Google Cloud Console Services
        </h3>
      </div>
      <div className="grid gap-6 grid-cols-1 lg:grid-rows-2 lg:grid-cols-1">
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <div className="grid bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border-[1px] border-[#F5F5F5]">
            <div className="flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/google-cloud-console/grid1.png"
                height={217}
                width={333}
                alt="Innovation Hub"
              />
            </div>
            <div className="p-6 flex flex-col justify-end gap-2">
              <p
                className={
                  "font-[600] text-lg sm:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Innovation Hub
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-lg " +
                  dmsansfont
                }
              >
                Automate your sales workflow to close deals faster and focus on
                building relationships.
              </p>
            </div>
          </div>

          <div className="grid bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border-[1px] border-[#F5F5F5]">
            <div className="flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/google-cloud-console/grid2.png"
                height={320}
                width={600}
                alt="Data-Driven Decisions"
              />
            </div>
            <div className="p-6 flex flex-col justify-end gap-2">
              <p
                className={
                  "font-[600] text-lg sm:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Data-Driven Decisions
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-lg " +
                  dmsansfont
                }
              >
                Automate your sales workflow to close deals faster and focus on
                building relationships.
              </p>
            </div>
          </div>

          <div className="grid bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border-[1px] border-[#F5F5F5]">
            <div className="flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/google-cloud-console/grid3.png"
                height={230}
                width={566}
                alt="Robust Security"
              />
            </div>
            <div className="p-6 flex flex-col justify-end gap-2">
              <p
                className={
                  "font-[600] text-lg sm:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Robust Security
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-lg " +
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
          <div className="flex flex-col bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border-[1px] border-[#F5F5F5]">
            <div className="flex justify-center items-center rounded-t-2xl">
              <Image
                src="/images/optimized/google-cloud-console/grid4.png"
                height={302}
                width={770}
                alt="Global Reach & Scalability"
                className="rounded-2xl"
              />
            </div>
            <div className="p-6 flex flex-col justify-end gap-2">
              <p
                className={
                  "font-[600] text-lg sm:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Global Reach & Scalability
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-lg " +
                  dmsansfont
                }
              >
                Tailor Zoho CRM to your business with flexible modules, layouts,
                and workflows.
              </p>
            </div>
          </div>

          <div className="flex flex-col bg-white rounded-2xl shadow-[0px_15px_21px_3px_#91919114] border-[1px] border-[#F5F5F5]">
            <div className="flex justify-center md:justify-end items-center rounded-2xl">
              <Image
                src="/images/optimized/google-cloud-console/grid5.png"
                height={253}
                width={854}
                alt="AI & ML Integration"
                className="rounded-2xl"
              />
            </div>
            <div className="p-6 flex flex-col justify-end gap-2">
              <p
                className={
                  "font-[600] text-lg sm:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                AI & ML Integration
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-lg " +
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

export default Functionality;
