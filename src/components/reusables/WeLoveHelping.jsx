import Image from "next/image";
import Link from "next/link";

function WeLoveHelping() {
  return (
    // <section class="px-4 lg:px-16 bg-[#3166C2] text-[#ffffff] support-container">
    //   <div class="flex flex-wrap container mx-auto">
    //     <div class="grid lg:grid-cols-2 gap-8 items-center">
    //       <div class="hidden md:block support-image">
    //         <img
    //           src="/images/cloud-hosting/cloud-hero-bg.png"
    //           alt="Our support people are very much friendly and they are always online and ready to help you at anytime, no matter it's your fault or our fault."
    //           class="ml-0 "
    //         />
    //       </div>

    //       <div>
    //         <p class="mb-5 font-black text-4xl md:text-6xl font-['source_serif_pro']">
    //           We love helping you.
    //         </p>

    //         <p class="md:text-xl leading-relaxed">
    //           Our in-house, expert team is always on hand to help answer your
    //           questions, get you started, and grow your presence online.
    //           <br />
    //           <br />
    //           Nest Nepal engineers are available 24/7 to discuss your
    //           requirements and suggest the best solution for you.
    //           <br />
    //           <br />
    //           We will never sell you something you do not need, and all
    //           consultants are also support technicians so will be able to
    //           understand your requirements and explain your options.
    //         </p>
    //         <Link
    //           href="https://api.whatsapp.com/send?phone=9779815111199"
    //           target="_blank"
    //         >
    //           <button class=" py-3 px-5 text-[14px] capitalize font-medium bg-[transparent] text-[white] border hover:scale-105 border-white transition ease-in-out duration-300 my-5 px-2">
    //             WhatsApp Now
    //           </button>
    //         </Link>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    <div className="bg-[#EEE4D6]">
      <div className="container flex item-center justify-center overflow-hidden w-full">
        <div className=" flex item-center justify-center w-full">
          <div className="lg:flex items-end hidden">
            <Image
              className="-mt-10"
              src="/images/web-hosting/support.svg"
              height={350}
              width={350}
            />
          </div>
          <div className="flex items-center justify-center lg:ms-20 py-10">
            <div className="flex-column">
              <div className="font-[700] text-[40px] lg:text-[46px] leading-[54px] text-[#1D2A3B] max-w-[700px]">
                Our hosting support team is always available to help.
              </div>
              <div className="font-[500] text-[16px] leading-[25.5px] pt-6 max-w-[775px] text-[#2A2A2A]">
                We will never sell you something you do not need, and all
                consultants are also support technicians so will be able to
                understand your requirements and explain your options.
              </div>
              <Link href="/contact">
                <div className="flex items-center justify-center w-[240px] h-[55px] text-center bg-[#000000] text-[#FFFFFF] mt-10 rounded-[4px] hover:scale-[1.03] duration-300 transition-all ease-in-out">
                  Contact Now
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeLoveHelping;
