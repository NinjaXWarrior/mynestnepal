import Link from "next/link";
import { sourceserifprofont } from "./font/sourceserifpro";
import { poppinsfont } from "./font/poppins";

function StartJourney() {
  return (
    <section class="px-4 lg:px-16 pt-16 pb-8  flex flex-col grow-0 justify-center items-center bg-[#1D4191]">
      <div class="container mx-auto flex flex-col justify-center items-center">
        <div
          class={
            "text-center font-bold lg:text-4xl md:text-3xl text-3xl flex gap-4 flex-col justify-center items-center text-[#ffffff] " +
            sourceserifprofont
          }
        >
          Embark on your online journey today with the best web hosting company
          in Nepal!
        </div>

        <div class="mx-auto flex justify-center items-center mt-8 flex-row">
          <Link href="/hosting#plans" class=" mx-2 -my-5">
            <button
              class={
                "px-8 md:px-16 py-3 text-[16px] border-2 border-transparent transition-colors duration-700 transform g-[#63C9FA] bg-[#D7E9FD] hover:bg-[#ffffff] text-black rounded-[4px] my-10 border-indigo-300 font-[500] " +
                poppinsfont
              }
            >
              Chat with us
            </button>
          </Link>
          <Link
            href="https://api.whatsapp.com/send?phone=9779815111199"
            class="mx-2 -my-5"
            target="_blank"
          >
            <Link
              href="contact"
              class="px-8 md:px-16 py-3 text-[16px] border-2 bg-transparent g-[#2F59AF] bg-[#63C9FA] hover:bg-[#faf1f1] hover:text-black text-white rounded-[4px] transition-colors duration-700 transform my-10 font-[500]"
            >
              Contact us
            </Link>
          </Link>
        </div>
        {/* <!-- <div class="journey-buttons-container mx-auto">
            <div
                class="flex md:flex-row w-full justify-center journey-buttons w-3/4"
            >
                <div class="mx-5 md:-my-3 flex items-center justify-center">
                    <Link href="/hosting#plans" target="_blank">
                        <button
                            class="px-8 py-4 text-2xl transition-colors duration-700 transform g-[#63C9FA] bg-[#D7E9FD] hover:bg-[#ffffff] text-[#2F59AF] rounded-lg my-10 border-indigo-300"
                            >View Plans</button
                        >
                    </Link>
                </div>
                <div class="mx-5 md:-my-3 flex items-center justify-center">
                    <Link
                        href="https://api.whatsapp.com/send?phone=9779815111199"
                        target="_blank"
                    >
                        <button
                            class="px-8 py-4 text-2xl border-2 bg-transparent g-[#2F59AF] bg-[#63C9FA] hover:bg-[#faf1f1] hover:text-[#2F59AF] text-[#63C9FA] rounded-lg transition-colors duration-700 transform my-10"
                            >WhatsApp</button
                        >
                    </Link>
                </div>
            </div>
        </div> --> */}
      </div>
    </section>
  );
}

export default StartJourney;
