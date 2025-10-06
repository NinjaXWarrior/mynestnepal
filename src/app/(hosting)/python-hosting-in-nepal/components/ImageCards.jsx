import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function ImageCards() {
  return (
    <div className="my-12">
      <LeftRight
        title="Fast, Scalable, and Developer-Focused Python Hosting"
        image="/images/optimized/python/leftright.png"
        alt="Fast, Scalable, and Developer-Focused Python Hosting"
        des="Our Python hosting is designed for ease of use, high performance, and scalability, perfect for frameworks like Django, Flask, and FastAPI. With NVMe SSDs,  applications run faster and scale effortlessly to meet growing demands."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Reliable and Secure Hosting"
        points={[
          {
            point:
              "Pre-configured environments for Django, Flask,FastAPI and virtual environments.",
          },
          {
            point:
              " Compatible with TensorFlow and PyTorch  for advanced workflows.",
          },
          {
            point:
              "NVMe SSD-powered servers for up to 7x faster app performance.",
          },
          {
            point:
              "Easily scale your resources as your projects grow, with no downtime.",
          },
        ]}
      />
      <RightLeft
        title="Secure and Robust Python Hosting Solutions"
        image="/images/optimized/python/rightleft.png"
        alt="Secure and Robust Python Hosting Solutions"
        des="Enjoy secure Python hosting with free SSL, regular backups, and real-time monitoring. Gain full control over your project configuration and library updates, with 24/7 support for smooth, secure operations."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Advanced Python Hosting"
        points={[
          {
            point:
              "Automatic SSL, regular backups, and real-time monitoring to secure your applications.",
          },
          {
            point:
              "Full control to configure and install necessary libraries and tools.",
          },
          {
            point:
              "24/7 support for setup, troubleshooting, and Python-specific questions. ",
          },
          {
            point:
              "High-quality infrastructure with fast load times and consistent performance.",
          },
        ]}
      />
    </div>
  );
}

export default ImageCards;
