import { poppinsfont } from "../font/poppins";
import { sourceserifprofont } from "../font/sourceserifpro";
import PriorityCard from "../reusables/home/priorityCard";
import Image from "next/image";

function WebHostingInNepal() {
  return (
    <section class="px-4 lg:px-16 mt-10">
      <div class="container mx-auto md:4/4">
        <p
          class={
            "text-center md:text-xl uppercase font-[500] " + poppinsfont
          }
        >
          best web hosting company with a decade of &nbsp;
          <span class="text-[#00b67a]">expertise.</span>
        </p>

        <p
          class={
            "text-center font-[700] text-4xl md:text-6xl my-5 text-[#1D2A3B] leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          The most loved domain and hosting choice for over 20,000 websites in
          Nepal.
        </p>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-16 2xl:gap-16 my-16">
          <PriorityCard
            title="priority support"
            des="Our Agents are always up for you. No Matter the issue is on our end or your end, We take it seriously and prioritize your issue."
          >
            <Image
              src="/images/home/support.png"
              alt=""
              height={100}
              width={100}
            />
          </PriorityCard>
          <PriorityCard
            title="Litespeed Web Server"
            des="The Industry Standard, leading high-performance, high-scalability web server from LiteSpeed technologies."
          >
            <Image
              src="/images/home/plane.png"
              alt=""
              height={100}
              width={100}
            />
          </PriorityCard>
          <PriorityCard
            title="Free SSL Certificate"
            des="Powered by Let's Encrypt, each SSL Certificate provided helps secure the connection between your websites and your visitors."
          >
            <Image src="/images/home/ssl.png" alt="" height={100} width={100} />
          </PriorityCard>
          <PriorityCard
            title="Daily Backup"
            des="We do take Regular Backups of your cPanel account. Ever messed up your site ? Generate a Support ticket and get a Link to Download your Backup file."
          >
            <Image
              src="/images/home/backup.png"
              alt=""
              height={100}
              width={100}
            />
          </PriorityCard>
        </div>
        <img
          src="/images/professional-services/kathmandu.png"
          alt="Nest Nepal"
          class="mx-auto pt-10"
          loading="lazy"
        />
      </div>
    </section>
  );
}

export default WebHostingInNepal;
