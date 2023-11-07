import RegCard from "@/components/reusables/domains/RegCard";
import React from "react";
import Image from "next/image";
import { sourceserifprofont } from "@/components/font/sourceserifpro";

function RegistrationInNepal() {
  return (
    <section class="px-4 lg:px-16 py-20 bg-[#E5EEFF]">
      <div class="container mx-auto">
        <div
          class={
            "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
          style={{ display: "flex", justifyContent: "center" }}
        >
          <h1 style={{ margin: "0;" }}>Domain Registration in Nepal</h1>&nbsp;
          is easy.
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 gap-10">
          <RegCard
            title="Make it memorable"
            des="Google is not the only place people can find your website. Users come across your site in different ways, sometimes from word of mouth, brochures, leaflets and business cards."
          >
            <Image
              src="/images/domains/1.png"
              alt=""
              height={100}
              width={100}
            />
          </RegCard>
          <RegCard
            title="Get similar TLDs that users might land on"
            des="Getting your preferred domain name is step one. The next step is getting all other TLDs such as .in, .co, .org, .net and .co.uk and more."
          >
            <Image
              src="/images/domains/1.png"
              alt="icon1"
              height={100}
              width={100}
              priority
            />
          </RegCard>
          <RegCard
            title="Include a location or keywords"
            des="If your business focuses on a geographic region, try to put the location into the name of your domain."
          >
            <Image
              src="/images/domains/5.png"
              alt="icon2"
              height={100}
              width={100}
            />
          </RegCard>
          <RegCard
            title="Use a top web hosting provider"
            des="No matter how well you’ve done every other thing, your hard work will be undone by a poor web host provider. Use Nest Nepal's Shared Hosting to Power your Brand new Domain Name."
          >
            <Image
              src="/images/domains/4.png"
              alt="icon3"
              height={100}
              width={100}
            />
          </RegCard>
          <RegCard
            title="Don’t forget about privacy"
            des="Think about your privacy when registering your domain name. You should consider using a domain privacy to hide the registration details of your domain name from the public WHOIS database."
          >
            <Image
              src="/images/domains/3.png"
              alt="icon4"
              height={100}
              width={100}
            />
          </RegCard>
          <RegCard
            title="Do your research"
            des="When you pick the right domain name, the next step is to make sure that it’s marketable and viable."
          >
            <Image
              src="/images/domains/2.png"
              alt="icon5"
              height={100}
              width={100}
            />
          </RegCard>
        </div>
      </div>
    </section>
  );
}

export default RegistrationInNepal;
