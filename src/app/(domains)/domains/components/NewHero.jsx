import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import Button from "@/components/reusables/Button";
import Image from "next/image";

const NewHero = () => {
 
  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center">
          <p className={"pb-5 font-[500] text-xs leading-4 " + poppinsfont}>
            <span className="bg-[#E5EEFF] text-[#2E76F3] px-3 py-2 rounded-md">
              Best Domains in Nepal
            </span>
          </p>
          <h1
            className={
              "font-[700] text-[22px] md:text-4xl lg:text-[40px] sm:leading-[44px] md:leading-[50px] max-w-xl text-[#242424] " +
              montserratfont
            }
          >
            Acquire the Best Domain Name for Your Business
          </h1>
          <p
            className={
              "font-[400] text-[#565656] leading-7 text-base sm:text-base pt-[10px] sm:pt-[18px] lg:max-w-xl " +
              dmsansfont
            }
          >
            Kickstart your website with the leading domain registration in
            Nepal! Register your ideal domain at unbeatable prices to build a
            professional online presence today!
          </p>
          <ul
            className={
              "flex flex-col md:flex-row gap-x-8 gap-y-4 sm:gap-y-6 text-sm sm:text-[15px] leading-5 tracking-wider text-[#242424] pt-6 pb-5 lg:max-w-2xl " +
              dmsansfont
            }
          >
            <div className="flex flex-col gap-4 sm:gap-6">
              <li className="flex gap-x-1.5 items-center">
                <Image
                  width={24}
                  height={24}
                  src="/images/optimized/domains/icon1.png"
                  alt="Domain Registration"
                />
                Instant Domain Registration
              </li>
              <li className="flex gap-x-1.5 items-center">
                <Image
                  width={24}
                  height={24}
                  src="/images/optimized/domains/icon3.png"
                  alt="DNS Management"
                />
                DNS Management
              </li>
            </div>
            <div className="flex flex-col gap-4 sm:gap-6">
              <li className="flex gap-x-1.5 items-center">
                <Image
                  width={24}
                  height={24}
                  src="/images/optimized/domains/icon2.png"
                  alt="Quick Domain Transfer"
                />
                Quick Domain Transfer
              </li>
              <li className="flex gap-x-1.5 items-center">
                <Image
                  width={24}
                  height={24}
                  src="/images/optimized/domains/icon4.png"
                  alt="24/7 Support"
                />
                24/7 Support
              </li>
            </div>
          </ul>
          <form
            id="check"
            method="post"
            action="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query"
            className="max-w-[538px] flex items-center justify-between bg-white px-2 py-1 rounded-md md:min-w-[450px] shadow-[0px_15px_21px_0px_#00000014;]"
          >
            <input
              type="text"
              name="query"
              placeholder="Enter a domain name"
              className={
                "w-full py-4 md:py-4 px-3 text-xs md:text-[14.5px] border-none outline-none " +
                dmsansfont
              }
            />
            <div>
              {/* <button
                type="submit"
                aria-label="Submit search"
                className={
                  "bg-gradient-to-r from-[#499BFF] to-[#2064ED] text-white px-8 py-2 md:py-3 rounded-md font-[500] text-xs md:text-[14.5px] hover:scale-[1.03] transition-all ease-in-out duration-300 " +
                  dmsansfont
                }
              >
                Search
              </button> */}
              <Button
                className="bg-gradient-to-r from-[#499BFF] to-[#2064ED] text-white "
                size="lg"
                type="submit"
                aria-label="Submit search"
              >
                Search
              </Button>
            </div>
          </form>
        </div>
        <div className="hidden lg:flex justify-center ">
          <div>
            <Image
              src="/images/optimized/domains/hero.png"
              width={593}
              height={564}
              alt="domain hero"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewHero;
