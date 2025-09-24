import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="WordPress hosting that’s Fast and Secure"
        image="/images/optimized/wordpress-hosting/leftright.png"
        alt="WordPress hosting that’s Fast and Secure"
        des="Get WordPress hosting that is fast, secure, and reliable. With NVMe SSD storage, load your web pages faster, easy one-click install, and advanced features to ensure seamless and secure operation for your site."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized for Speed and Security"
        points={[
          {
            point:
              "Fully optimized for wordPress delivering high performance and reliability.",
          },
          {
            point: "Easy wordPress installation in one click and easy setup",
          },
          {
            point:
              "NVME ssd storage and integrated caching for faster loading speeds.",
          },
          {
            point:
              "Automatic updates and robust security features to keep your site protected.",
          },
        ]}
      />
      <RightLeft
        title="Reliable WordPress Hosting for Growing Websites"
        image="/images/optimized/wordpress-hosting/rightleft.png"
        alt="Reliable WordPress Hosting for Growing Websites"
        des="Our WordPress hosting, designed for performance and scalability, offers smooth resource scaling, fast load times, and 24/7 fully managed support so you can grow your website without any interruptions."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Seamless Performance and Growth"
        points={[
          {
            point:
              "Servers that have been optimized for maximum efficiency and speedy load times.",
          },
          {
            point:
              "As your website expands, use a single click to scale your resources up or down without experiencing any downtime.",
          },
          {
            point:
              "superior user experience and seamless navigation thanks to high-performance infrastructure.",
          },
          {
            point:
              "Fully managed hosting with expert support to manage all your WordPress needs.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
