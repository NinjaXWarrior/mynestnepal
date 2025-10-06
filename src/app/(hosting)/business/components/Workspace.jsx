import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Comprehensive Hosting Solutions for Business"
        image="/images/optimized/business/leftright.png"
        alt="Comprehensive Hosting Solutions for Business"
        des="Nest Nepal offers Business Hosting to deliver robust, feature-rich solutions for businesses. This package includes unlimited NVMe SSD storage, free SSL, and business email accounts. It’s the perfect choice for startups and enterprises, offering seamless growth and scalability."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Tailored for Business Success"
        points={[
          {
            point:
              "Unlimited NVMe SSD storage and bandwidth keep your website running smoothly.",
          },
          {
            point:
              " Free SSL and professional email accounts ensure security and reliability.",
          },
          {
            point:
              "Flexible scaling options make it easy to grow as your business grows.",
          },
          {
            point:
              "Perfect for startups and enterprises looking for speed and scalability.",
          },
        ]}
      />
      <RightLeft
        title="High Performance and Scalable Hosting"
        image="/images/optimized/business/rightleft.png"
        alt="High Performance and Scalable Hosting"
        des="Nest Nepal delivers the fastest, most reliable, and scalable hosting solutions for businesses. With NVMe SSD storage and high uptime, it ensures a seamless, uninterrupted website experience. It's the perfect choice for growing businesses."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Boost Your Business"
        points={[
          {
            point:
              "High-speed NVMe SSD storage which ensures smooth and seamless user experiences.",
          },
          {
            point:
              "Reliable uptime to keep your website reliable and always accessible.",
          },
          {
            point:
              "Scalable plans that  grow with your business, adapting to your needs. ",
          },
          {
            point:
              "Designed to handle traffic surges without compromising performance.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
