import Link from "next/link";
import React from "react";

function AfterHero() {
  return (
    <div className="bg-[#f0faff]">
      <section class="container px-4 lg:px-16 py-20 ">
        <div>
          <h1 class="font-light tracking-wider block text-center text-xl">
            CONTACT PRESS, MEDIA AND LEGAL
          </h1>
          <p class="md:text-center text-[#242424] font-black text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px] my-10 tracking-wider">
            Email specific programs & offices
          </p>
        </div>
        <div class="grid lg:grid-cols-3 gap-16 lg:gap-28 first-custom">
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/3b6dc82e-036a-424f-8f92-84ad84d47d00/public"
              alt="ico-team"
            />
            <h2 class="text-2xl font-semibold my-3">Press & Media</h2>
            <p>
              If you’re a member of the press or have press and media questions,
              please email:{" "}
              <span class="text-blue-500">
                <Link href="mailto:press@nestnepal.com">
                  press@nestnepal.com
                </Link>
              </span>
            </p>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/43b7dacc-c2d2-4598-88b3-d33c1ba73700/public"
              alt="ico-handshake"
            />
            <h2 class="text-2xl font-semibold my-3">Affiliate Program</h2>
            <p>
              For any questions about our affiliate program, please email:{" "}
              <span class="text-blue-500">
                <Link href="mailto:affiliates@nestnepal.com">
                  affiliates@nestnepal.com
                </Link>
              </span>
            </p>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/07164acb-f11e-4c54-f40c-fbf8bbf2e100/public"
              alt="ico-contract"
            />
            <h2 class="text-2xl font-semibold my-3">Legal</h2>
            <p>
              Please review our{" "}
              <span class="text-blue-500">
                <Link href="/terms-of-service">terms of service</Link>
              </span>{" "}
              and{" "}
              <span class="text-blue-500">
                <Link href="/privacy-policy">privacy notice</Link>
              </span>
              . For all other legal questions email:{" "}
              <span class="text-blue-500">
                <Link href="mailto:legal@nestnepal.com">
                  legal@nestnepal.com
                </Link>
              </span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AfterHero;
