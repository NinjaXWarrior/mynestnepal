import Link from "next/link";

function WeLoveHelping() {
  return (
    <section class="px-4 lg:px-16 bg-[#3166C2] text-[#ffffff] support-container">
      <div class="flex flex-wrap container mx-auto">
        <div class="grid lg:grid-cols-2 gap-8 items-center">
          <div class="hidden md:block support-image">
            <img
              src="/images/cloud-hosting/cloud-hero-bg.png"
              alt="Our support people are very much friendly and they are always online and ready to help you at anytime, no matter it's your fault or our fault."
              class="ml-0 "
            />
          </div>

          <div>
            <p class="mb-5 font-black text-4xl md:text-6xl font-['source_serif_pro']">
              We love helping you.
            </p>

            <p class="md:text-xl leading-relaxed">
              Our in-house, expert team is always on hand to help answer your
              questions, get you started, and grow your presence online.
              <br />
              <br />
              Nest Nepal engineers are available 24/7 to discuss your
              requirements and suggest the best solution for you.
              <br />
              <br />
              We will never sell you something you do not need, and all
              consultants are also support technicians so will be able to
              understand your requirements and explain your options.
            </p>
            <Link
              href="https://api.whatsapp.com/send?phone=9779815111199"
              target="_blank"
            >
              <button class=" py-3 px-5 text-[14px] capitalize font-medium bg-[transparent] text-[white] border hover:scale-105 border-white transition ease-in-out duration-300 my-5 px-2">
                WhatsApp Now
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WeLoveHelping;
