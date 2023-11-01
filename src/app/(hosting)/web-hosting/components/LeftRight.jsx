import Link from "next/link";

function LeftRight() {
  return (
    <>
      <section class="px-4 lg:px-16 py-20">
        <div class="flex flex-wrap container md:4/4 mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <img
                src="/images/web-hosting/15.png"
                alt="Nest Nepal has the most affordable and beginner friendly web hosting and administrative control panel"
                class="mx-auto"
                loading="lazy"
              />
            </div>

            <div>
              <p class="mb-4 text-sm tracking-wider">
                Affordable & Beginner Friendly
              </p>

              <p class="mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px]">
                Anyone can get it, Anyone can use it.
              </p>

              <p class="mb-8 md:text-xl">
                Web Hosting allows multiple websites to share server resources,
                making it a cost-effective option for individuals and small
                businesses starting their online presence.
              </p>

              <Link href="#plans">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section class="px-4 lg:px-16 py-20">
        <div class="flex flex-wrap container md:4/4 mx-auto">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <div>
              <p class="mb-4 text-sm tracking-wider">Easy To Manage</p>

              <p class="mb-5 font-black text-[#1D2A3B] text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px]">
                Everything At One Place, So Manageable.
              </p>

              <p class="mb-8 md:text-xl">
                Web Hosting offers several advantages, including affordability
                and simplicity in managing your website. It allows multiple
                websites to share server resources, reducing individual costs
                and eliminating the need for technical expertise.
              </p>

              <Link href="#plans">
                <button class="w-fit text-center py-3 px-8 border-2 border-black hover:rounded font-medium capitalize button-wcg transition ease-in duration-200 hover:scale-110">
                  Get Started
                </button>
              </Link>
            </div>
            <div>
              <img
                src="/images/web-hosting/18.png"
                alt="You can easily manage all services at one place with Nest Nepal"
                class="mx-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LeftRight;
