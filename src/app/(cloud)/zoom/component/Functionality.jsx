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
        <h2>Why Choose Nest Nepal’s Zoom Plan?</h2>
        <h3
          className={
            "font-[400] text-sm sm:text-base text-center leading-[22px] text-[#393939] pt-3 sm:pt-5 " +
            poppinsfont
          }
        >
          Enjoy the following features with every Zoom plan
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 bg-[#0A5CFE] border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114] flex flex-col justify-end items-center text-center">
          <Image
            src="/images/optimized/zoom/grid1.png"
            height={217}
            width={460}
            alt="HD Video and Audio"
            className="rounded-2xl mb-2 hidden lg:block"
          />
          <div className="p-6">
            <p
              className={
                "font-[600] text-lg lg:text-xl leading-6 text-white " +
                poppinsfont
              }
            >
              HD Video and Audio
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-white leading-6 max-w-[345px] pt-2 " +
                dmsansfont
              }
            >
              Easy deal tracking with drag-and-drop, multi-sales pipeline
              management.
            </p>
          </div>
        </div>

        <div className="lg:col-span-4 bg-[#F8F4E8] border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114] flex flex-col justify-end items-center text-center">
          <Image
            src="/images/optimized/zoom/grid2.png"
            height={220}
            width={460}
            alt="Screen Sharing"
            className="rounded-2xl mb-2 hidden lg:block"
          />
          <div className="p-6">
            <p
              className={
                "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                poppinsfont
              }
            >
              Screen Sharing
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] pt-2 " +
                dmsansfont
              }
            >
              Communicate with customers directly from the CRM & various social
              media channels.
            </p>
          </div>
        </div>

        <div className="lg:col-span-4 lg:row-span-2 bg-[#F8F4E8] border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114] flex flex-col items-center justify-end text-center lg:text-left">
          <div className="h-full relative w-full">
            <Image
              src="/images/optimized/zoom/grid3.png"
              fill
              objectFit="cover"
              alt="Meeting Recording"
              className="rounded-2xl "
            />
          </div>
          <div className="p-6">
            <p
              className={
                "font-[600] text-lg lg:text-xl leading-6 text-[#0E0E0E] " +
                poppinsfont
              }
            >
              Meeting Recording
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] pt-2 " +
                dmsansfont
              }
            >
              Communicate with customers directly from the CRM & various social
              media channels.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 bg-[#D6E5FC] border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114] flex flex-col md:flex-row items-center justify-center text-center md:text-left">
          <div>
            <Image
              src="/images/optimized/zoom/grid4.png"
              height={200}
              width={580}
              alt="Chat and File Sharing"
              className="rounded-2xl hidden lg:block"
            />
          </div>
          <div className="flex flex-col items-start lg:items-center">
            <div className="p-6">
              <p
                className={
                  "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                  poppinsfont
                }
              >
                Chat and File Sharing
              </p>
              <p
                className={
                  "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-[345px] pt-2 " +
                  dmsansfont
                }
              >
                Engage through chat and share files instantly during meetings.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#F8F4E8] border-[1px] border-[#F5F5F5] rounded-2xl shadow-[0px_15px_21px_3px_#91919114] flex flex-col md:flex-row items-center lg:items-start text-center md:text-left ">
          <div className="flex items-center h-full">
            <Image
              src="/images/optimized/zoom/grid5.png"
              height={200}
              width={460}
              alt="Virtual Backgrounds"
              className="rounded-2xl hidden lg:block"
            />
          </div>
          <div className="flex flex-col items-center lg:items-start lg:items-left justify-center h-full p-6">
            <p
              className={
                "font-[600] text-lg lg:text-xl text-[#0E0E0E] leading-6 " +
                poppinsfont
              }
            >
              Virtual Backgrounds
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-[#393939] leading-6 max-w-xs pt-2 " +
                dmsansfont
              }
            >
              Manage deals and contacts anywhere with our Cloud-Based Access and
              mobile app.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 bg-black lg:bg-[url('/images/optimized/zoom/grid6.png')] lg:h-[430px] bg-cover bg-center rounded-2xl shadow-[0px_15px_21px_3px_#91919114] flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="flex flex-col items-center lg:items-start justify-center h-full p-6">
            <p
              className={
                "font-[600] text-lg lg:text-xl leading-6 text-white " +
                poppinsfont
              }
            >
              Virtual Meetings
            </p>
            <p
              className={
                "font-[300] text-sm sm:text-base text-white leading-6 max-w-[260px] pt-2 " +
                dmsansfont
              }
            >
              Connect, collaborate, and get more done together with trusted
              video meetings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Functionality;
