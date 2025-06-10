import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Transform Your Data into Smart Business Insights"
        image="/images/optimized/power-bi/leftright.png"
        alt="Transform Your Data into Smart Business Insights"
        des="Nest Nepal helps you simplify data analytics using Microsoft Power BI, an advanced tool that converts complex datasets into interactive reports and dashboards. Whether you’re just starting or enhancing your current setup, our certified team delivers a complete solution for real-time, scalable, and secure data-driven decisions."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Tailored for Business Success"
        points={[
          {
            point: "End-to-end Power BI setup, licensing, and integration",
          },
          {
            point: "Custom dashboards tailored to your business KPIs",
          },
          {
            point: "Real-time reporting and AI-powered analytics",
          },
          {
            point: "Expert support for seamless collaboration and scalability",
          },
        ]}
      />
      <RightLeft
        title="Tools That Drive Real-Time Decisions Across Your Organization"
        image="/images/optimized/power-bi/rightleft.png"
        alt="Tools That Drive Real-Time Decisions Across Your Organization"
        des="We deliver customized Power BI solutions in Nepal that make data accessible and actionable without requiring deep technical skills. As a trusted Microsoft Partner, Nest Nepal empowers your teams to unlock insights, predict trends, and share reports effortlessly."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Boost Your Business"
        points={[
          {
            point: "Connect data from multiple platforms with ease",
          },
          {
            point: "Build and share reports via Teams, Excel, or mobile",
          },
          {
            point: "Detect trends, patterns, and anomalies with AI",
          },
          {
            point: "Embed analytics directly into your daily workflows",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
