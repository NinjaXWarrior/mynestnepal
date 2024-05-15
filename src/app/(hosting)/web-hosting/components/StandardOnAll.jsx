import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function StandardOnAll() {
  return (
    <>
      <LeftRight
        subtitle={"#2"}
        title="Nothing Acts Faster Than Automated Back Up."
        des={
          "Our server takes automatic backup of your cPanel on daily basis so that you don't have to worry about loss of data even when your website is compromised."
        }
        link={"#plans"}
        buttonName={"Get Started"}
        image={"/images/web-hosting/web-lr.png"}
        alt={
          "Nest Nepal provides smooth experience to your online business increasing the site speed"
        }
        // iconsrc="/images/zoho/rli1.png"
      />
      <RightLeft
        subtitle="#3"
        title="All-in-One Solution for Your Needs."
        image="/images/web-hosting/web-lr-2.png"
        alt="Nest Nepal provides smooth experience to your online business increasing the site speed"
        des="Web Hosting offers several advantages, including affordability and
        simplicity in managing your website. It allows multiple websites to
        share server resources, reducing individual costs and eliminating the need for technical expertise."
        buttonName="Get Started"
        link="#plans"
        // iconsrc="/images/zoho/rli1.png"
      />
    </>
  );
}

export default StandardOnAll;
