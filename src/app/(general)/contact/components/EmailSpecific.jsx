import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import Link from "next/link";

const Specific = () => {
  return (
    <div className="container py-12">
      <div>
        <div>
          <p
            className={
              "font-[400] text-sm sm:text-base leading-6 tracking-wide text-[#393939] text-center pt-10 " +
              poppinsfont
            }
          >
            CONTACT PRESS, MEDIA AND LEGAL
          </p>
          <h2
            className={
              "font-[700] text-[22px] sm:text-3xl md:text-[40px] sm:leading-[44px] tracking-wider text-[#393939] text-center pt-1 pb-12 " +
              montserratfont
            }
          >
            Email specific programs & offices.
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F8F9FA] rounded-xl flex flex-col py-6">
            <div className="hidden lg:flex justify-center items-center">
              <Image
                src="/images/optimized/contact/program.png"
                height={251}
                width={600}
                alt=""
              />
            </div>
            <div className="flex flex-col sm:pl-6 justify-center ">
              <div className="flex flex-col sm:justify-center p-8">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl md:text-2xl leading-6 tracking-wide text-[#393939] py-2 pt-0 lg:pt-8 " +
                    poppinsfont
                  }
                >
                  Affiliate Program
                </p>
                <p
                  className={
                    "font-[400] text-sm sm:text-base leading-6 text-[#424B57] max-w-[470px] " +
                    poppinsfont
                  }
                >
                  For any questions about our affiliate program, please email:{" "}
                  <Link
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=contact@nestnepal.com.np"
                    target="_blank"
                  >
                    <span className="text-[#1818B3] underline">
                      contact@nestnepal.com.np
                    </span>
                  </Link>
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-rows-2 gap-6">
            <div className="bg-[#F0F4FF] grid sm:grid-cols-10 rounded-xl">
              <div className=" col-span-6 flex flex-col justify-center p-8">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl md:text-2xl leading-6 tracking-wide text-[#393939] py-2 " +
                    poppinsfont
                  }
                >
                  Press & Media{" "}
                </p>
                <p
                  className={
                    "font-[400] text-sm sm:text-base leading-6 text-[#424B57] max-w-[300px] " +
                    poppinsfont
                  }
                >
                  If you’re a member of the press or have media related question
                  <br />
                  please email:{" "}
                  <Link
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=contact@nestnepal.com.np"
                    target="_blank"
                  >
                    <span className="text-[#1818B3] underline">
                      contact@nestnepal.com.np
                    </span>
                  </Link>
                   
                </p>
              </div>
              <div className=" col-span-4  items-center justify-center hidden lg:flex ">
                <Image
                  src="/images/optimized/contact/mic.png"
                  height={195}
                  width={200}
                  alt=""
                />
              </div>
            </div>
            <div className="bg-[#FFEBC8] grid sm:grid-cols-10 rounded-xl">
              <div className=" col-span-5 flex flex-col justify-center py-8 pl-8">
                <p
                  className={
                    "font-[600] text-lg sm:text-xl md:text-2xl leading-6 tracking-wide text-[#393939] py-2 " +
                    poppinsfont
                  }
                >
                  Legal Acts
                </p>
                <p
                  className={
                    "font-[400] text-sm sm:text-base leading-6 text-[#424B57]  max-w-[300px] " +
                    poppinsfont
                  }
                >
                  Please review our{" "}
                  <span className="text-[#1818B3] underline">
                    terms of service
                  </span>
                  . For all other legal questions <br />
                  email:{" "}
                  <Link
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=contact@nestnepal.com.np"
                    target="_blank"
                  >
                    <span className="text-[#1818B3] underline">
                      contact@nestnepal.com.np
                    </span>
                  </Link>
                </p>
              </div>
              <div className="hidden lg:flex col-span-5 items-center justify-center">
                <Image
                  src="/images/optimized/contact/legal.png"
                  height={171}
                  width={300}
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Specific;
