import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";

function Hero() {
  return (
    <section class="px-4 lg:px-16 pt-16 lg:pb-0 flex flex-col grow-0 justify-center items-center bg-[#3166C2] text-[#ffffff]">
      <div class="container mx-auto">
        <div class="grid md:grid-cols-3 lg:grid-cols-3 gap-20 relative pb-9">
          <div>
            <h1 class="uppercase font-bold text-[15] tracking-wider">
              WEB HOSTING IN NEPAL
            </h1>
            <p
              class={
                "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
                sourceserifprofont
              }
            >
              Best Web Hosting Company in Nepal
            </p>
            <p class="font-bold text-2xl font-['source_serif_pro']">
              As Affordable as <br />
              <span class="text-4xl">Rs. 90/</span>mo
            </p>
            <Link href="#plans">
              <button class="py-3 text-lg capitalize font-medium g-[#63C9FA] bg-[#63C9FA] hover:bg-[#ffffff] text-[#2F59AF] transition ease-in-out duration-300 my-5 px-2">
                host your website
              </button>
            </Link>
            <ul class="list-disc pl-4">
              <li>Get blazing fast performance</li>
              <li>Witness the power of web hosting</li>
              <li>99.99% uptime guarantee</li>
              <li>100% support guarantee</li>
            </ul>
          </div>
          <div class="hidden lg:block mb-auto">
            <img
              src="/images/web-hosting/hero_bg.png"
              alt="Buy web hosting with the best web hosting provider in Nepal"
              width="400px"
              class="absolute bottom-0"
            />
          </div>
          <div class="text-black">
            <div class="hidden lg:block"></div>
            <div class="bg-white rounded p-4 md:p-8">
              <p class="text-lg font-medium">
                Pros of Web Hosting from Nest Nepal:
              </p>
              <ul class="list-disc pl-8 mt-4 space-y-3">
                <li>
                  <span class="underline">Scalability</span>: Easily adjust to
                  changing business needs with on-demand resources.
                </li>
                <li>
                  <span class="underline">Performance</span>: 2x Faster with
                  nvme-SSD
                </li>
                <li>
                  <span class="underline">Limitless</span>: Unlimited Websites
                  with Superior Performance
                </li>
                <li>
                  <span class="underline">Support</span>: Industry Experienced
                  Admins and Support Staffs
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
