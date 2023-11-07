import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Link from "next/link";

function Hero() {
  return (
    <>
      <section class="px-4 lg:px-16 pt-16 pb-16 lg:pb-0 bg-[#3166C2] text-[#ffffff]">
        <div class="container mx-auto">
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-20 relative pb-9">
            <div>
              <div class="uppercase font-bold text-[15] tracking-wider">
                <h1 style={{ margin: "0;" }}>Cloud Hosting in Nepal</h1>|
                Managed Cloud Host - Nest Nepal
              </div>
              <p
                class={
                  "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
                  sourceserifprofont
                }
              >
                Unleash the Power of Cloud Hosting for Your Business
              </p>
              <p class="font-bold text-2xl font-['source_serif_pro']">
                As Low as <br />
                <span class="text-4xl">Rs. 150/</span>mo
              </p>
              <Link href="#plans">
                <button class="px-8 py-4 text-lg capitalize font-medium g-[#63C9FA] bg-[#63C9FA] hover:bg-[#ffffff] text-[#2F59AF] transition ease-in-out duration-300 my-5">
                  host your site
                </button>
              </Link>
              <ul class="list-disc pl-4">
                <li>Get blazing fast performance</li>
                <li>Witness the power of cloud</li>
                <li>99.99% uptime guarantee</li>
                <li>100% support guarantee</li>
              </ul>
            </div>
            <div class="hidden lg:block mb-auto">
              <img
                src="/images/hero/2.png"
                alt="Buy the cloud hosting in nepal from nepal's best cloud hosting provider which is Nest Nepal"
                width="380px"
                class="absolute bottom-0"
              />
            </div>
            <div class="text-black">
              <div class="hidden lg:block"></div>
              <div class="bg-white rounded p-4 md:p-8">
                <p class="text-lg font-medium">
                  Pros of Cloud Hosting from Nest Nepal:
                </p>
                <ul class="list-disc pl-8 mt-4 space-y-3">
                  <li>
                    <span class="underline">Scalability</span>: Easily adjust to
                    changing business needs with on-demand resources.
                  </li>
                  <li>
                    <span class="underline">Cost-efficiency</span>: Lower costs
                    compared to traditional on-premise hosting solutions.
                  </li>
                  <li>
                    <span class="underline">Reliability</span>: High uptime and
                    improved disaster recovery options.
                  </li>
                  <li>
                    <span class="underline">Accessibility</span>: Access your
                    data and applications from anywhere with an internet
                    connection.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
