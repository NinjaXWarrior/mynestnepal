import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function QualityVpsHosting() {
  return (
    <section class="px-4 lg:px-8 py-20 container mx-auto">
      <p class="md:text-center text-xl text-[#1d2a3b] uppercase">
        quality vps hosting in nepal
      </p>

      <p
        class={
          "md:text-center text-[#1D2A3B] font-black text-4xl md:text-6xl mt-5 mb-12 " +
          sourceserifprofont
        }
      >
        Scalable, Powerful & Flexible Hosting
      </p>

      <div class="grid md:grid-cols-3 gap-8">
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/dee579b4-2dcf-47af-986e-4c35d2489200/public"
            alt="multiserver"
            loading="lazy"
          />
          <h2 class="text-2xl font-bold mt-5 mb-4 text-[#242424]">
            Multi-Server Management
          </h2>
          <p>
            Need more than one server? You can add more VPS, or even Shared and
            Dedicated hosting services to your account and effortlessly manage
            everything in one place.
          </p>
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/dee579b4-2dcf-47af-986e-4c35d2489200/public"
            alt="multiserver"
            loading="lazy"
          />
          <h2 class="text-2xl font-bold mt-5 mb-4 text-[#242424]">
            Advanced Capabilities
          </h2>
          <p>
            Our VPS servers are designed from the ground up to support
            everything you could need, like Secure Shell (SSH) access,
            server-side includes, log file access and web-based managers for
            files, databases, and email. Customise your own .htaccess files,
            cron jobs, and php.ini files.
          </p>
        </div>
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/dee579b4-2dcf-47af-986e-4c35d2489200/public"
            alt="multiserver"
            loading="lazy"
          />
          <h2 class="text-2xl font-bold mt-5 mb-4 text-[#242424]">
            Easy Control
          </h2>
          <p>
            Get Easy Control of your VPS with our Management Portal without ever
            Worrying about the No of Reboots you've to do or No. of resets
            you've to do.
          </p>
        </div>
      </div>
    </section>
  );
}

export default QualityVpsHosting;
