import Link from "next/link";
import { sourceserifprofont } from "./font/sourceserifpro";
import { poppinsfont } from "./font/poppins";

function StartJourney() {
  return (
    <section className="px-4 lg:px-16 pt-16 pb-8  flex flex-col grow-0 justify-center items-center bg-primaryBlue bg-[url(/images/other/journeybg1.webp)] bg-bottom bg-no-repeat bg-contain">
      <div className="container mx-auto flex flex-col justify-center items-center">
        <div
          className={
            "text-white px-2 py-1 rounded-lg border border-white w-fit " +
            poppinsfont
          }
        >
          Safeguarding Your Nest
        </div>
        <h2
          className={
            "text-center font-bold lg:text-4xl lg:leading-[48px] mt-3 md:text-3xl text-3xl flex gap-4 flex-col justify-center items-center text-[#ffffff] max-w-[1000px] " +
            sourceserifprofont
          }
        >
          Our support team is like a builder bird—meticulous, skilled, and ready
          to solve your web challenges.
        </h2>

        <div className="mx-auto flex justify-center items-center mt-12 mb-8 flex-row">
          <div className="mx-2">
            <Link
              href="https://wa.me/+9779815111199"
              className={
                "px-2 md:px-16 py-2 md:py-3 text-[14px] md:text-[16px] border-2 border-transparent transition-colors duration-700 transform g-[#63C9FA] bg-[#FFFFFF] hover:bg-[#ffffff] text-black rounded-[2px] my-10 border-indigo-300 font-[500] " +
                poppinsfont
              }
            >
              Chat with us
            </Link>
          </div>
          <div class="mx-2" target="_blank">
            <Link
              href="/contact"
              className="px-2 md:px-16 py-[10px] md:py-4 text-[14px] md:text-[16px] bg-[rgba(139,139,255,0.4)] hover:bg-[rgba(139,139,255,0.6)] text-white rounded-[2px] transition-colors duration-700 transform my-10 font-[500]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StartJourney;
