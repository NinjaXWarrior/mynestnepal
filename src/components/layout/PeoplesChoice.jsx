import { sourceserifprofont } from "../font/sourceserifpro";

function PeoplesChoice(children) {
  return (
    <>
      <section class="px-4 lg:px-16 my-10 container mx-auto">
        <p class="md:text-center text-xl text-[#1d2a3b]">
          Tens of Five Star Ratings.{" "}
          <span class="text-[#00b67a]">Every Day.</span>
        </p>

        <p
          class={
            "md:text-center text-[#1D2A3B] font-black text-4xl md:text-6xl mt-5 mb-12 " +
            sourceserifprofont
          }
        >
          The Reason Behind People's Choice...
        </p>

        <div class="swiper">
          <div class="swiper-wrapper">
            <div class="text-center sm:text-left grid sm:grid-cols-2 lg:grid-cols-4 gap-4 2xl:gap-8 swiper-slide">
              <div class="bg-[#f5f7f8] p-8 rounded">
                <img
                  class="mx-auto sm:mx-0"
                  loading="lazy"
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                  alt="5-star-rating"
                  width="100px"
                />

                <p class="text-2xl my-5">
                  Really love the service and the customer service. The best web
                  hosting in Nepal.
                </p>

                <div>
                  <p class="font-medium">Shanti Thapa</p>
                  <p>Nest Nepal Customer</p>
                </div>
              </div>

              <div class="bg-[#f5f7f8] p-8 rounded swiper-slide">
                <img
                  class="mx-auto sm:mx-0"
                  loading="lazy"
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                  alt="5-star-rating"
                  width="100px"
                />

                <p class="text-2xl my-5">
                  The Nest Nepal team is responsive and proactive for support.
                </p>

                <div>
                  <p class="font-medium">Kshitiz Rai</p>
                  <p>Nest Nepal Customer</p>
                </div>
              </div>
              <div class="bg-[#f5f7f8] p-8 rounded">
                <img
                  class="mx-auto sm:mx-0"
                  loading="lazy"
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                  alt="5-star-rating"
                  width="100px"
                />

                <p class="text-2xl my-5">
                  Best Web hosting in Nepal, I am using this for few months and
                  I am satisfied.
                </p>

                <div>
                  <p class="font-medium">Subas Kandel</p>
                  <p>Nest Nepal Customer</p>
                </div>
              </div>
              <div class="bg-[#f5f7f8] p-8 rounded">
                <img
                  class="mx-auto sm:mx-0"
                  loading="lazy"
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                  alt="5-star-rating"
                  width="100px"
                />

                <p class="text-2xl my-5">
                  Their support team is awesome. I have got a swift support.
                </p>

                <div>
                  <p class="font-medium">Milan Maharjan</p>
                  <p>Nest Nepal Customer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="flex my-16 w-full">
          <div class="flex flex-col gap-4 w-full items-center justify-center">
            <img
              loading="lazy"
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/2a129794-477f-4fac-4e4f-5aead76f9300/public"
              alt="trustpilot"
              width="150px"
            />
            {/* 
						<img
							loading="lazy"
							src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
							alt="5 star rating"
							width="150px"
						/> */}
          </div>
        </div>

        <p class="text-center text-2xl font-['source_serif_pro'] text-[#1d2a3b] my-5">
          Our customers rate us
          <span class="font-bold"> Excellent</span>
          <img
            class="inline mx-1"
            loading="lazy"
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
            alt="trustpilot"
            width="150px"
          />{" "}
          with <span class="font-bold underline">Trustscore 4.8</span> out of 5
        </p>
      </section>
    </>
  );
}

export default PeoplesChoice;
