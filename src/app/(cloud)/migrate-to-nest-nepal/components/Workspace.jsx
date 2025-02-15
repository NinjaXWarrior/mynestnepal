import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Seamless and Efficient Migration Process"
        image="/images/migrate/leftright.svg"
        alt="Optimized Hosting"
        des="At Nest Nepal, we work toward ensuring that the migration process is simple and hassle-free for all our clients. Our expert team ensures no data loss and minimal downtime. Migration processes at Nest Nepal are conducted in the following steps:"
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Hassle-free transfer"
        points={[
          {
            point:
              "Full assessment of your current infrastructure.",
          },
          {
            point:
              " A customized migration plan to suit your needs.",
          },
          {
            point:
              "Smooth and safe data transfer .",
          },
          {
            point: 
            "Ongoing support after migration for optimal performance.",
          },
        ]}
      />
      <RightLeft
        title="Seamless and Efficient Migration Process"
        image="/images/migrate/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="At Nest Nepal, we employ the latest technology in hosting to ensure your website runs smoothly. With seamless migration, fast page loads, and great responsiveness across all devices, your website is up and reliable, ensuring top-notch performance at all times."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Performance-Driven Hosting"
        points={[
          {
            point:
              "Effortless migration with minimal downtime.",
          },
          {
            point:
              "Instant page loads for a seamless experience.",
          },
          {
            point:
              "Easily handle traffic spikes without performance loss. ",
          },
          {
            point: "Continuous availability to keep your business online.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
