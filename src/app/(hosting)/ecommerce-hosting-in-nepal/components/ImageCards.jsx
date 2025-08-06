import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function ImageCards() {
  return (
    <div className="my-12">
      <LeftRight
        title="High-Performance Hosting for Your Online Store"
        image="/images/optimized/ecom-hosting/leftright.png"
        alt="Optimized Hosting"
        des="Boost your store’s performance with fast load times and optimized hosting, ensuring a seamless shopping experience for your customers."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Empowering Your eCommerce Journey"
        points={[
          {
            point: "Lightning-fast load times to improve user experience.",
          },
          {
            point: "Optimized for high-traffic online stores.",
          },
          {
            point: "Seamless shopping experience with minimal delays.",
          },
          {
            point: "Advanced performance technology for faster response times.",
          },
        ]}
      />
      <RightLeft
        title="Optimized Hosting for Seamless eCommerce Growth"
        image="/images/optimized/ecom-hosting/rightleft.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="Our hosting infrastructure adapts to meet the growing demands of your eCommerce business, ensuring smooth operations as your store expands."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Scalable Solutions for Growing Businesses"
        points={[
          {
            point: "Adapts to increasing website traffic and sales.",
          },
          {
            point: "Scalable infrastructure to meet business growth needs.",
          },
          {
            point: "Reliable performance with minimal downtime.",
          },
          {
            point: "Easily manage transactions, payments, and inventory.",
          },
        ]}
      />
    </div>
  );
}

export default ImageCards;
