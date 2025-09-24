import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Web Hosting that's Actually Fast and Actually Smart "
        image="/images/optimized/webhosting/leftright.png"
        alt="Web Hosting that's Actually Fast and Actually Smart "
        des="Get WordPress hosting that doesn't mess around. Along with one-click installs and clever features that keep everything operating smoothly and securely, NVMe SSD storage ensures that your pages load before visitors become impatient."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "<b>Pages load before you finish blinking -</b> seriously fast speeds that keep visitors happy.",
          },
          {
            point:
              "<b>Scale up without the headache -</b> grow your hosting as your business takes off.",
          },
          {
            point:
              "<b>Lock down your site -</b> with SSL encryption and security features that actually work.",
          },
          {
            point:
              "<b>Install 150+ apps instantly -</b> one click and you're done, no technical know-how is needed.",
          },
        ]}
      />
      <RightLeft
        title="Web Hosting That Actually Delivers on Performance"
        image="/images/optimized/webhosting/rightleft.png"
        alt="Powerful Web Hosting "
        des="Power up your website with hosting that loads fast and stays online when it matters. When necessary, scale up, and use functional features to safeguard your website."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Boosted Performance"
        points={[
          {
            point:
              "Servers designed for speed which allow your pages to load instantly.",
          },
          {
            point:
              "Without requiring complex upgrades, you can quickly adapt resources as your website expands and changes.",
          },
          {
            point:
              "Use installation tools that don't require a computer science degree to get online quickly.",
          },
          {
            point:
              "Manage spikes in traffic without causing your website to crash or slow down.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
