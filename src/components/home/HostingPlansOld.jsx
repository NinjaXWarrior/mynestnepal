import { sourceserifprofont } from "../font/sourceserifpro";
import Card from "../reusables/home/Card";

function HostingPlans() {
  return (
    <section class="xl:container sm:container md:container lg:container mx-auto pt-20 ">
      <h1
        className={
          "md:text-center px-8 text-[#242424] text-4xl md:text-6xl leading-[42px] md:leading-[72px] font-black " +
          sourceserifprofont
        }
      >
        Nest Nepal: Best Web Hosting in Nepal to Ever Exist.
      </h1>
      <h2 class="md:text-center px-8 md:text-xl text-[#485c77] mt-5 mb-16">
        Nest Nepal is #1 best web hosting in Nepal packed with Unlimited
        nvme-SSD Disk Space and Bandwidth with Free Domain, SSL & Email
        Accounts.
      </h2>
      <div class="flex flex-col lg:flex-row gap-3 xl:gap-5 items-center md:px-10">
        <Card
          cardImg="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/c3eb252c-6064-4a64-8da4-9ef153bd3d00/public"
          alt="Cloud hosting in Nepal"
          cardTitle="Cloud Hosting"
          cardDes="Harness the cloud's potential with our cutting-edge cloud hosting in Nepal."
          ctaLink="/cloud-hosting"
        />

        <Card
          cardImg="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/9fd97d98-4b6d-4dd8-641c-11ebae3c4f00/public"
          alt="VPS hosting in Nepal"
          cardTitle="VPS Hosting"
          cardDes="Supercharge your website with our high-performance VPS hosting solutions."
          ctaLink="/vps-hosting"
        />

        <Card
          bestSelling="true"
          cardImg="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/c12e31d3-605e-4134-e584-b317b6050100/public"
          alt="WordPress hosting in Nepal"
          cardTitle="WordPress Hosting"
          cardDes="Experience the real difference of running WordPress site on Cloud hosting."
          ctaLink="wordpress-hosting-in-nepal"
        />
      </div>
    </section>
  );
}

export default HostingPlans;
