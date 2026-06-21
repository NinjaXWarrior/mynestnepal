import Button from "@/components/reusables/Button";
import Image from "next/image";
import { Search, ArrowRight, ShieldCheck, ShieldAlert, Headset } from "lucide-react";

const NewHero = () => {
  return (
    <div className="w-full  py-16 px-4">
      <div className="container mx-auto flex flex-col items-center">

        {/* Main Header */}
        <h1 className="text-[36px] md:text-[48px] font-semibold text-[#1A1A1A] tracking-tight text-center mb-6">
          Search for a domain name
        </h1>

        {/* Pill-shaped Search Form */}
        <form
          id="check"
          method="post"
          action="https://myaccount.nestwebhost.com/cart.php?a=add&domain=register&query"
          className="w-full max-w-150 flex items-center bg-white pl-4 pr-2 py-1.5 rounded-full border border-gray-200/60 mb-6 shadow-xs"
        >
          <Search className="text-gray-400 w-5 h-5 shrink-0" />
          <input
            type="text"
            name="query"
            placeholder="Type the domain you want"
            className="w-full py-2.5 px-3 text-[14.5px] text-gray-700 placeholder-gray-400 border-none outline-none bg-transparent"
          />
          <div>
            
            <button
              className="bg-[#0044BB] size-10 rounded-full! flex justify-center items-center  "
              type="submit"
              aria-label="Submit search"
            >
            <svg width="30" height="30" viewBox="0 0 40 40" fill="white" xmlns="http://www.w3.org/2000/svg" className="rotate-45">
  <path d="M26.3197 13.2794C26.5383 13.4981 26.6613 13.795 26.6613 14.1042L26.6613 22.7663C26.6611 23.4103 26.1388 23.9328 25.4948 23.9329C24.8506 23.9329 24.3284 23.4105 24.3283 22.7664L24.329 16.92L14.9298 26.3192C14.4743 26.7744 13.7355 26.7744 13.2799 26.3192C12.8244 25.8636 12.8246 25.1249 13.2799 24.6692L22.6775 15.2716L16.8352 15.2716C16.1909 15.2717 15.668 14.7484 15.6678 14.1043C15.6679 13.4602 16.1904 12.9381 16.8343 12.9378L25.4948 12.9377C25.8041 12.9378 26.101 13.0607 26.3197 13.2794Z" fill="white"/>
</svg>
            </button>
          </div>
        </form>

        {/* Mini Trust Badges Row */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs md:text-[13px] text-[#4A4A4A] font-medium mb-12">
          <span className="flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-gray-600" /> 1-year Free Domain Privacy
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-gray-600" /> 2-factor Authentication
          </span>
          <span className="flex items-center gap-1.5">
            <Headset className="w-4 h-4 text-gray-600" /> 24/7 Expert Support
          </span>
        </div>

        {/* Feature Cards Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-13 gap-5 w-full">

          {/* Card 1: Wide Promor Card (5 Cols) */}
          <div className="md:col-span-5  rounded-[20px] p-8 text-white flex flex-col justify-between min-h-90 shadow-sm"
            style={{
              background: "linear-gradient(115deg, #1A326D 28.83%, #045DC3 118.14%), #7B66FF"
            }}
          >
            <div>
              <div className="bg-[#CCFF00] text-black font-bold text-lg w-10 h-10 rounded-md flex items-center justify-center mb-6">
                %
              </div>
              <h2 className="text-[26px] md:text-[32px] text-white! font-semibold leading-tight tracking-tight ">
                Register .com domain for only $0.01*/1st yr
              </h2>
            </div>
            <p className="text-[16px]  leading-relaxed mt-6 ">
              *Applicable when you choose a 3-year term. Standard renewal rates apply after year one.*Applicable when you choose a 3-year term. Standard renewal rates apply after year one.
            </p>
          </div>

          {/* Card 2: Metrics & User Image Card (3.5 Cols) */}
          <div className="md:col-span-4  rounded-[20px] pt-7 px-6 flex flex-col justify-between overflow-hidden relative min-h-90 shadow-sm"
            style={{
              background: "linear-gradient(180deg, #4374A9 0%, #608FC3 100%)"
            }}
          >
            <div className="text-white z-10">
              <h3 className="text-[32px] font-bold leading-none">15,000+</h3>
              <p className="text-[16px]  mt-1">domains registered</p>
            </div>

            <div className="absolute inset-0 flex justify-end items-end " >
              <div className="w-full flex justify-end mt-auto self-end">
                <Image
                  src="/revamp/domains/prakas.webp"
                  width={303}
                  height={354}
                  alt="domains registered metric illustration"
                />
              </div>
            </div>
          </div>

          {/* Card 3: Domain Transfer (3.5 Cols) */}
          <div className="md:col-span-4 bg-[#162E65] rounded-[20px] p-7 text-white flex flex-col justify-center min-h-90 relative shadow-sm">
            <div className="absolute top-6 right-6 text-white/60 hover:text-white cursor-pointer">
              <span className="text-xl font-light">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M26.3197 13.2794C26.5383 13.4981 26.6613 13.795 26.6613 14.1042L26.6613 22.7663C26.6611 23.4103 26.1388 23.9328 25.4948 23.9329C24.8506 23.9329 24.3284 23.4105 24.3283 22.7664L24.329 16.92L14.9298 26.3192C14.4743 26.7744 13.7355 26.7744 13.2799 26.3192C12.8244 25.8636 12.8246 25.1249 13.2799 24.6692L22.6775 15.2716L16.8352 15.2716C16.1909 15.2717 15.668 14.7484 15.6678 14.1043C15.6679 13.4602 16.1904 12.9381 16.8343 12.9378L25.4948 12.9377C25.8041 12.9378 26.101 13.0607 26.3197 13.2794Z" fill="#F8F9FA" />
                </svg>
              </span>
            </div>

            {/* Visual illustrative transfer element box */}
            <div className=" mb-4">
              <Image
                src={"/revamp/domains/Domain transfer.webp"}
                width={250}
                height={60}
                alt="transfer domain"
              />
            </div>

            <div>
              <h3 className="text-[24px] font-medium mb-2">Domain transfer</h3>
              <p className="text-[16px] leading-relaxed ">
                We made domain transfer easy - .com from $9.99. We made domain transfer easy - .com from $9.99
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default NewHero;