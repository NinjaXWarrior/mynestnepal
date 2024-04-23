import React from "react";
import Card from "@/components/reusables/hosting/Card";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import { poppinsfont } from "@/components/font/poppins";

function HostingPlans() {
  return (
    <section class="container mx-auto my-16 px-10" id="plans">
      <div className="mb-12 w-full text-center flex flex-col items-center justify-center">
        <div
          class={
            "w-full mt-3 mb-3 font-[900] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[38px] relative leading-[48px] non-italic text-[#363636] " +
            sourceserifprofont
          }
        >
          Find the Best Hosting <span className="text-primaryBlue">Plans </span>
          that suitable for you.{" "}
        </div>
        <div className={"text-[#393939] font-[500] text-[18px] " + poppinsfont}>
          Whether you’re just starting your business or ready to level up, there
          is a plan for you.
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-10">
        <Card
          title="Shared Hosting"
          startPrice="90"
          duration="mo"
          previousPrice="was Rs. 2040/ yr"
          des="Bring your first website to life with our feature-rich shared hosting plans at the best hosting prices."
          link="/web-hosting/"
          renewsAt="*Renews at Rs.1800/year"
        />

        <Card
          title="Cloud Hosting"
          startPrice="150"
          duration="mo"
          previousPrice="was Rs. 3240/ yr"
          des="Get the best cloud hosting to host your web projects on a cloud that’s 10x faster, scalable and highly secured."
          link="/cloud-hosting/"
          renewsAt="*Renews at Rs.3000/year"
        />

        <Card
          title="Wordpress Hosting"
          startPrice="120"
          duration="mo"
          previousPrice="was Rs. 2640/ yr"
          des="Nest Nepal offers cheap & optimized wordpress hosting with free domain name, SSL & 99% guaranteed uptime."
          link="/wordpress-hosting-in-nepal/"
          renewsAt="*Renews at Rs.2400/year"
        />

        <Card
          title="Ecommerce Hosting"
          startPrice="1099"
          duration="mo"
          previousPrice="was Rs. 13688/ yr"
          des="Run your eCommerce store with your preferred cloud providers and enjoy best-in-class hosting experience."
          link="/ecommerce-hosting-in-nepal/"
          renewsAt="*Renews at Rs.13188/year"
        />

        <Card
          title="Nepal Based VPS"
          startPrice="1399"
          duration="mo"
          previousPrice="was Rs. 17000/ yr"
          des="Experience high-performance Nepal based VPS delivering speed, reliability, and personalized support for your online success journey."
          link="/nepal-based-vps-hosting/"
          renewsAt="*Renews at Rs.16788/year"
        />

        <Card
          title="International VPS"
          startPrice="1000"
          duration="mo"
          previousPrice="was Rs. 13200/ yr"
          des="Experience unmatched performance, scalability, and security on your journey to digital excellence with International VPS"
          link="/vps-hosting/"
          renewsAt="*Renews at Rs.12000/year"
        />
        <Card
          title="Reseller Hosting"
          startPrice="849"
          duration="mo"
          previousPrice="was Rs. 10800/ yr"
          des="Nest Nepal provides unlimited Reseller hosting Services in Nepal with super fast nvme-SSD & a free Domain name."
          link="/reseller-hosting-in-nepal/"
          renewsAt="*Renews at Rs.10188/year"
        />

        <Card
          title="Node Js Hosting"
          startPrice="150"
          duration="mo"
          previousPrice="was Rs. 3120/ yr"
          des="Deploy Nodejs or MERN stack application or website with Nest Nepal in a few minutes. You can begin with basic node js hosting."
          link="/nodejs-hosting-in-nepal/"
          renewsAt="*Renews at Rs.3000/year"
        />

        <Card
          title="Python Hosting"
          startPrice="150"
          duration="mo"
          previousPrice="was Rs. 3120/ yr"
          des="Buy the best Python web hosting in Nepal with nvme-SSD space, free ssl, Unlimited websites, & instant provisioning."
          link="/python-hosting-in-nepal/"
          renewsAt="*Renews at Rs.3000/year"
        />
        <Card
          title="Tomcat Hosting"
          startPrice="90"
          duration="mo"
          previousPrice="was Rs. 2040/ yr"
          des="Buy Tomcat Hosting in Nepal from Nest Nepal and enjoy high-performance server capabilities."
          link="/tomcat-hosting-in-nepal/"
          renewsAt="*Renews at Rs.1800/year"
        />
      </div>
    </section>
  );
}

export default HostingPlans;
