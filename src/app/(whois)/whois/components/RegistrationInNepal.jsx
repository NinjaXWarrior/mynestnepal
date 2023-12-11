import { sourceserifprofont } from "@/components/font/sourceserifpro";
import React from "react";

function RegistrationInNepal() {
  return (
    <section class="px-4 lg:px-16 py-20">
      <div class="container mx-auto">
        <p
          class={
            "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Domain Registration in Nepal is easy.
        </p>

        <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h2 class="font-medium leading-[21.6px] text-lg">
              Include a location or keywords
            </h2>
            <p class="leading-relaxed mt-2 text-sm">
              If your business focuses on a geographic region, try to put the
              location into the name of your domain
            </p>
          </div>
          <div>
            <h2 class="font-medium leading-[21.6px] text-lg">
              Make it memorable
            </h2>
            <img src="/public/Images/domains/1.png" alt="" />
            <p class="leading-relaxed mt-2 text-sm">
              Google is not the only place people can find your website. Users
              come across your site in different ways, sometimes from word of
              mouth, brochures, leaflets and business cards.
            </p>
          </div>
          <div>
            <h2 class="font-medium leading-[21.6px] text-lg">
              Get similar TLDs that users might land on
            </h2>
            <p class="leading-relaxed mt-2 text-sm">
              Getting your preferred domain name is step one. The next step is
              getting all other TLDs such as .in, .co, .org, .net and .co.uk and
              more.
            </p>
          </div>
          <div>
            <h2 class="font-medium leading-[21.6px] text-lg">
              Keep it concise
            </h2>
            <p class="leading-relaxed mt-2 text-sm">The shorter the better.</p>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mt-8 md:mt-16">
          <div>
            <h2 class="font-medium leading-[21.6px] text-lg">
              Avoid using “the”
            </h2>
            <p class="leading-relaxed mt-2 text-sm">
              It only adds meaningless length to your domain name when you use
              “the” as the first word in your domain.
            </p>
          </div>
          <div>
            <h2 class="font-medium leading-[21.6px] text-lg">
              Use a top web hosting provider
            </h2>
            <p class="leading-relaxed mt-2 text-sm">
              No matter how well you’ve done every other thing, your hard work
              will be undone by a poor web host provider. Use Nest Nepal's
              Shared Hosting to Power your Brand new Domain Name.
            </p>
          </div>
          <div>
            <h2 class="font-medium leading-[21.6px] text-lg">
              Don’t forget about privacy
            </h2>
            <p class="leading-relaxed mt-2 text-sm">
              Think about your privacy when registering your domain name. You
              should consider using a domain privacy to hide the registration
              details of your domain name from the public WHOIS database.
            </p>
          </div>
          <div>
            <h2 class="font-medium leading-[21.6px] text-lg">
              Do your research
            </h2>
            <p class="leading-relaxed mt-2 text-sm">
              When you pick the right domain name, the next step is to make sure
              that it’s marketable and viable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RegistrationInNepal;
