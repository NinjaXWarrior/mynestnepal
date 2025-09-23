import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Secure Your Domain with Confidence & Confidentiality"
        image="/images/optimized/domains/leftright.png"
        alt="Optimized Hosting"
        des="Your domain is valuable - treat it that way. Lock it up, keep your contact info current, turn on two-factor authentication, and watch for anything fishy. These simple steps stop hackers from stealing your domain or pretending to be you online."
        // buttonName="WhatsApp Now"
        // link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Web Hosting Done Smartly"
        subtitleClass="bg-[#EBF6FF] !px-3 py-2 leading-4 rounded-md !text-base w-fit"
        points={[
          {
            point:
              "<b>Lock it down tight -</b> stop anyone from transferring your domain without permission.",
          },
          {
            point:
              "<b>Keep your details updated -</b> old contact info means you won't get those important security warnings and renewal reminders when you need them most.",
          },
          {
            point:
              "<b>Turn on two-factor authentication -</b> it's like having a second lock on your door that makes it much tougher for hackers to break in.",
          },
          {
            point:
              "<b>Keep an eye on things -</b> do quick checks for any strange activity so you can spot trouble early.",
          },
        ]}
      />
      <RightLeft
        title="Build Trust with Local Domain Extensions"
        image="/images/optimized/domains/rightleft.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="Your online success really depends on choosing the right local domain extension. Go with a regional domain and you're basically putting up a sign that says to local customers. It builds trust and makes you way easier to find when people search locally."
        // buttonName="WhatsApp Now"
        // link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Get a Strong Local Identity"
        subtitleClass="bg-[#EBF6FF] !px-3 py-2 text-lg leading-4 rounded-md !text-base w-fit"
        points={[
          {
            point:
              "Connect directly with your local market by choosing the right extension.",
          },
          {
            point:
              "Improve your SEO rankings by targeting domain extensions for your local audience.",
          },
          {
            point:
              "Make your brand more recognizable and relatable to your community.",
          },
          {
            point:
              "Gain the trust of your audience by establishing a genuine local identity.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
