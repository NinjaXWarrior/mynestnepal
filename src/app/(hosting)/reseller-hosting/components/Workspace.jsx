import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Reseller Hosting with High Performance and Reliability"
        image="/images/optimized/reseller-hosting/leftright.png"
        alt="Reseller Hosting"
        des="Our reseller hosting provides fast, secure, and scalable solutions with NVMe SSD storage, WHM, and cPanel. Enjoy free SSL certificates and advanced security for your clients' sites."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="High Performance and Reliability"
        points={[
          {
            point:
              "Customizable hosting plans to suit your client’s unique requirements.",
          },
          {
            point:
              "NVMe SSD storage delivers  fastest speed and optimized performance .",
          },
          {
            point:
              "Easily manage your client accounts and resources with full WHM and cPanel integration.",
          },
          {
            point:
              "Ensures your website security with free SSL certificates, backups, and advanced protection.",
          },
        ]}
      />
      <RightLeft
        title="Reliable, Secure, and Scalable Hosting Solutions"
        image="/images/optimized/reseller-hosting/rightleft.png"
        alt="Reliable, Secure, and Scalable Hosting Solutions"
        des="As your client base grows, so do your hosting resources. Rely on advanced technology, 24/7 support, seamless website migrations, and automated backups to ensure smooth operations and strong security."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Empower Your Business"
        points={[
          {
            point:
              "Scale your hosting resources effortlessly as your client base expands.",
          },
          {
            point:
              "Experience reliable performance with industry leading technology, and 24/7 support.",
          },
          {
            point:
              "Migrate websites seamlessly without any downtime and with hassle-free transfer options. ",
          },
          {
            point:
              "Protect your clients data with automated backups and robust security protocols",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
