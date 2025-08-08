import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Seamless Virtual Communication with Zoom"
        image="/images/optimized/zoom/leftright.png"
        alt="Seamless Virtual Communication with Zoom"
        des="Maximize your business's potential with Zoom’s easy-to-use platform for virtual meetings and webinars. Experience clear video and audio, along with smooth collaboration across your team, making every interaction more efficient and productive."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Effortless Virtual Meetings"
        points={[
          {
            point: "High-definition video and audio for clear communication.",
          },
          {
            point:
              "Screen sharing and file sharing for effective collaboration.",
          },
          {
            point: "Secure meetings with advanced encryption for privacy.",
          },
          {
            point: "Easy scheduling and seamless integration with calendars.",
          },
        ]}
      />
      <RightLeft
        title="Boost Collaboration and Productivity with Zoom"
        image="/images/optimized/zoom/rightleft.png"
        alt="Boost Collaboration and Productivity with Zoom"
        des="Facilitate your team's productivity with Zoom's intuitive services, enabling seamless collaboration. Enhance organization and connectivity within your business through effortless screen sharing, engaging chat, and smooth coordination, no matter where your team is located."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Seamless Collaboration and Communication"
        points={[
          {
            point: "Instant messaging and group chat for quick communication.",
          },
          {
            point:
              "Customizable virtual backgrounds for professional meetings.",
          },
          {
            point:
              "Breakout rooms for smaller team discussions and collaboration.",
          },
          {
            point: "Meeting recording for easy reference and sharing.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
