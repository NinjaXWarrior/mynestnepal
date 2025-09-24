import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function ImageCards() {
  return (
    <div className="my-12">
      <LeftRight
        title="Fast, Scalable, and Developer-Focused Python Hosting"
        image="/images/optimized/python/leftright.png"
        alt="Fast, Scalable, and Developer-Focused Python Hosting"
        des="Our Python hosting setup is all about making things easy to use, while keeping performance high and letting you scale up without hassle. It works great with stuff like Django, Flask, and FastAPI. You get NVMe SSDs that make apps run way quicker, and they handle scaling so your growing needs get met without much sweat."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Reliable and Secure Hosting"
        points={[
          {
            point:
              "We have pre-configured spots ready for Django, Flask, FastAPI, plus virtual environments to jump right in.",
          },
          {
            point:
              "It plays nice with TensorFlow and PyTorch too, which is handy for those more advanced setups you might need.",
          },
          {
            point:
              "The servers run on NVMe SSD power, pushing app speeds up to seven times faster than usual.",
          },
          {
            point:
              "Scaling your resources gets simple as projects expand, and there's no downtime to worry about.",
          },
        ]}
      />
      <RightLeft
        title="Secure and Robust Python Hosting Solutions"
        image="/images/optimized/python/rightleft.png"
        alt="Secure and Robust Python Hosting Solutions"
        des="You get secure Python hosting that comes with free SSL, plus they do regular backups and keep an eye on things in real time. I mean, you can take full control of how your project is set up, even handle those library updates yourself, and there's support around the clock to keep everything running smooth and safe."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Advanced Python Hosting"
        points={[
          {
            point:
              "Automatic SSL helps lock down your apps. Backups happen regularly, you know. And monitoring is real time, so nothing slips through.",
          },
          {
            point:
              "Full control means you configure whatever you need. Install the libraries and tools that fit your setup.",
          },
          {
            point:
              "Support is there 24/7 for getting things started, fixing issues, or just questions about Python stuff.",
          },
          {
            point:
              "The infrastructure is solid, with quick load times and performance that stays steady.",
          },
        ]}
      />
    </div>
  );
}

export default ImageCards;
