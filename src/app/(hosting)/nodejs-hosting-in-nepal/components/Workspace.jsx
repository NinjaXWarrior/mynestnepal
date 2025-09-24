import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Scalable and Optimized Node.js Hosting Solutions"
        image="/images/optimized/nodejs/leftright.png"
        alt="Scalable and Optimized Node.js Hosting Solutions"
        des="Our Node.js hosting comes with pre-configured environments. You get Git support too. And virtual environments that make development pretty much effortless. Thing is, it's all powered by NVMe SSDs for really fast performance. That way, you can scale up as your apps grow and change. You know, to handle whatever comes next."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Enhanced Security and Reliability"
        points={[
          {
            point:
              "Pre-configured Node.js setups come ready with Git, SSH, and virtual environments.",
          },
          {
            point:
              "You get smooth development, especially for JavaScript frameworks, you know.",
          },
          {
            point:
              "Those NVMe SSDs power everything, so apps just fly along at top speeds.",
          },
          {
            point:
              "Scaling resources is easy, keeps things running nice and even.",
          },
        ]}
      />
      <RightLeft
        title="Reliable Node.js Hosting for Enhanced Security"
        image="/images/optimized/nodejs/rightleft.png"
        alt="Reliable Node.js Hosting for Enhanced Security"
        des="With automatic SSL, real-time backups, and continuous monitoring, your environment remains secure at all times. You can easily customize it to your needs, with expert support available to address any Node.js challenges that may arise."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="High-Performance Node.js Hosting"
        points={[
          {
            point:
              "Automatic SSL, real-time backups, and continuous monitoring for security.",
          },
          {
            point:
              "Full environment customization to install needed libraries and tools",
          },
          {
            point: "24/7 expert support for Node.js setup and troubleshooting.",
          },
          {
            point:
              "Reliable infrastructure ensuring fast performance and high uptime.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
