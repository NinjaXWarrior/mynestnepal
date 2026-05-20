import PerformanceSectionReusable from "@/components/reusables/PerformanceSectionReusable";
import Image from "next/image";

const features = [
  "Manage emails and schedules within a single integrated solution with ease.",
  "Collaborate on documents, spreadsheets, and presentations from anywhere.",
  "Securely access and share files using cloud-based storage solutions.",
  "Set up virtual meetings using the excellent features of Google Meet.",
];

const featureList2 = [
  "Easily control user and permission settings using a single admin console.",
  "Protect sensitive data using Google’s advanced encryption technologies.",
  "Access emails and files anytime with mobile-friendly applications.",
  "Receive 24/7 expert support for uninterrupted business productivity.",
];

function optimize() {
  return (
    <div className="my-12">
      <div className="space-y-10  ">
        <PerformanceSectionReusable
          btnShow={true}
          btnType="link"
          reverse={"flex-col lg:flex-row-reverse"}
          btn_link="#plans"
          btn_text="Check Plans"
          btnText="Check Plans"
          linkShow={false}
          list={features}
          title={<>Google Workspace for Smarter Collaboration</>}
          content={
            <>
              Give your team the communication tools and seamless collaboration
              they need. Google Workspace covers it all, from emails to
              real-time documentation, to keep a team connected and productive
              from anywhere.
            </>
          }
        >
          <Image
            className="w-[522px] h-auto object-contain"
            height={522}
            width={522}
            src="/images/optimized/g-suite/performance2.png"
            alt="secure"
          />
        </PerformanceSectionReusable>
        <PerformanceSectionReusable
          btnShow={true}
          btnType="link"
          btn_link="#plans"
          btn_text="Check Plans"
          btnText="Check Plans"
          linkShow={false}
          list={featureList2}
          title={<>Google Workspace for Business Productivity</>}
          content={
            <>
              One-stop productivity suites to manage the operations of business
              without any hurdle. Google Workspace keeps businesses of all sizes
              running efficiently and fast with secure cloud storage, easy
              administration, and advanced protection.
            </>
          }
        >
          <Image
            className="w-[522px] h-auto object-contain"
            height={522}
            width={522}
            src="/images/optimized/g-suite/performance1.png"
            alt="secure"
          />
        </PerformanceSectionReusable>
      </div>
    </div>
  );
}

export default optimize;
