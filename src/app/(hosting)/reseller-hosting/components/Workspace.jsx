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
              "<b>Custom plans that fit -</b> tailor hosting to what your clients actually need.",
          },
          {
            point:
              "<b>NVMe SSD speed -</b> fastest storage for better performance across the board.",
          },
          {
            point:
              "<b>Easy client management -</b> full WHM and cPanel integration without the headaches.",
          },
          {
            point:
              "<b>Built-in security -</b> free SSL, backups, and protection that keeps sites safe.",
          },
        ]}
      />
      <RightLeft
        title="Reliable, Secure, and Scalable Hosting Solutions"
        image="/images/optimized/reseller-hosting/rightleft.png"
        alt="Reliable, Secure, and Scalable Hosting Solutions"
        des="As your client base grows, so do your hosting resources. Rely on advanced technology, 24/7 As your client base grows, your hosting grows with you. Count on smart technology, round-the-clock support, smooth website moves, and automatic backups to keep everything running securely and efficiently."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Empower Your Business"
        points={[
          {
            point:
              "<b>Scale effortlessly -</b> add resources as your client base grows.",
          },
          {
            point:
              "<b>Reliable performance -</b> advanced tech with 24/7 support that works.",
          },
          {
            point:
              "<b>Smooth website transfers -</b> migrations without downtime or hassle.",
          },
          {
            point:
              "<b>Keep client data safe -</b> automated backups and security that works.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
