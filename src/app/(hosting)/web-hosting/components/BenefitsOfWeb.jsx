import { sourceserifprofont } from "@/components/font/sourceserifpro";

function BenefitsOfWeb() {
  return (
    <section class="px-4 lg:px-16 mb-28 mt-8" id="features">
      <div class="container mx-auto">
        <p
          class={
            "font-black text-[#1D2A3B] text-4xl md:text-6xl mb-16 md:text-center leading-[42px] md:leading-[72px] " +
            sourceserifprofont
          }
        >
          Benefits of Web Hosting
        </p>

        <ul class="grid sm:grid-cols-2 md:grid-cols-3 gap-12 text-lg font-light lg:px-8 ">
          <li>Reliable uptime</li>
          <li>Scalability</li>
          <li>Technical support</li>
          <li>Backup and restore options</li>
          <li>Improved website performance</li>
          <li>Enhanced website security</li>
          <li>Email management</li>
          <li>Domain registration</li>
          <li>FTP access</li>
          <li>Database management</li>
          <li>Content management system compatibility</li>
          <li>Cost-effective options</li>
        </ul>
      </div>
    </section>
  );
}

export default BenefitsOfWeb;
