import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <RightLeft
        title=" Reliable Office Software for Expanding Teams "
        image="/revamp/microsoft/office.webp"
        alt="Office LSTC 2024’s Full Offline Access"
        des="Select stable office software built to support consistent business environments, remote offices, and regulated computers. Easily manage classic application setups across your entire hardware network."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Reliable and Efficient Productivity"
        points={[
          {
            point: "Run classic applications on dedicated devices without continuous changes",
          },
          {
            point: "Add new lifetime licenses on demand as your company expands",
          },
          {
            point: "Control setups and permissions across all office computers easily",
          },
         
        ]}
        buttonBg="lts-btn"
        iconColor="#0078D4"
        imageContainerclassName="bg-gradient-to-br from-[#BD75FD2E] via-[#6A8FD9] to-[#0078D48A] p-4 rounded-xl overflow-hidden max-h-full! lg:min-h-[500px]! flex "

      />
      <LeftRight
        title="Uninterrupted Productivity with Full Offline Access "
        image="/revamp/microsoft/menu.webp"
        alt="LSTC 2024"
        des="Office LTSC 2024 lets your team work with total freedom from the cloud. Complete tasks and write reports without worrying about internet cuts or network drops, ensuring uninterrupted efficiency and reliable performance every day."
        buttonName="Learn More"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Stable and Secure Long-Term Support"
        points={[
          {
            point:
              "Work continuously in remote areas with limited or no network connections",
          },
          {
            point: "Prevent data leaks by keeping files entirely isolated on local hard drives",
          },
          {
            point:
              "Maintain control over your software environment without unexpected updates",
          },
         
        ]}
        buttonBg="lts-btn"
        iconColor="#0078D4"
        imageContainerclassName="bg-gradient-to-br from-[#BD75FD2E] via-[#6A8FD9] to-[#0078D48A] p-4 rounded-xl overflow-hidden max-h-full!"
      />

    </div>
  );
}

export default optimize;
