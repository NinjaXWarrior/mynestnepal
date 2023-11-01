import Link from "next/link";
import React from "react";

function SupportAndAssitance() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#0c3256] text-white">
      <div class="container mx-auto md:4/4">
        <div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p class="mb-5 font-black text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px]">
              We help you Choose the Best Package Tailored for you.
            </p>

            <p class="mb-8 text-md md:text-xl">
              Your Personal Information may be used to optimize your experience
            </p>

            <Link
              href="https://api.whatsapp.com/send?phone=9881357587&text=I%20want%20a%20web%20hosting%20plan."
              target="_blank"
              class="text-md md:text-2xl underline underline-offset-4"
            >
              WhatsApp
            </Link>
          </div>

          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/116ef302-a738-4155-452a-d4d44a0d6600/public"
              loading="lazy"
              alt="support and assistance"
              class="mx-auto"
            />
          </div>
        </div>

        <div class="grid md:grid-cols-3 mt-16 gap-8 2xl:gap-16">
          <div>
            <p class="font-bold text-lg md:text-2xl capitalize mb-4">
              scalability
            </p>
            <p class="leading-relaxed">
              Get Started with what you actually need and upgrade when you need
              more power and resources. We offer an easy Upgrade option to any
              of our plans. It's just a click away. That's the reason why we
              claim ourselves as Best Web Hosting in Nepal
            </p>
          </div>
          <div>
            <p class="font-bold text-lg md:text-2xl capitalize mb-4">
              1-click install of over 150 free apps
            </p>
            <p class="leading-relaxed">
              Get access to over 150 free apps to create CMS sites (WordPress,
              Joomla), forums and blogs through Softaculous.
            </p>
          </div>
          <div>
            <p class="font-bold text-lg md:text-2xl capitalize mb-4">
              24/7 network security
            </p>
            <p class="leading-relaxed">
              Get peace of mind, knowing network security and DDoS protection is
              monitored around the clock.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SupportAndAssitance;
