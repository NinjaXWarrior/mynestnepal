import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Why from "./components/Why";
import Partner from "./components/Partner";
import Benifits from "./components/Benifits";
import Related from "./components/Related";
import Business from "./components/Business";
import DefenderComparison from "./components/DefenderComparison";
import Insite from "./components/Insite";
import Workspace from "./components/Workspace";
import FAQS from "./components/FAQS";
import Testimonials from "@/components/home/Testimonials";
import SEOSchema from "./components/SEOSchema";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Microsoft Partner in Nepal – Buy Office 365, Copilot & More",
  keywords:
    "microsoft partner in nepal, microsoft partner nepal, become microsoft partner nepal, microsoft reseller nepal, microsoft 365, ms 365, microsoft office 365, office 365 download, microsoft 365 business, install office 365, buy microsoft 365 in nepal, microsoft 365 nest nepal pricing, nest nepal office 365 subscription, nest nepal microsoft partner, microsoft partner kathmandu, office 365 online, microsoft office 365 business, office 365 nepal, activate office 365 free, office 365 business email, office outlook 365​, activate office 365​, buy office 365 business, download office 365 with product key​, microsoft office 365 partner​, microsoft copilot nepal, microsoft copilot reseller nepal, microsoft copilot features, ai tools for business, copilot in microsoft 365, bing ai, ms copilot nepal office, best ai tools for business, microsoft 365 copilot download, copilot for work, buy microsoft copilot nepal, microsoft copilot for businesses in nepal, microsoft copilot subscription nepal, microsoft copilot for developers nepal, microsoft copilot for it companies nepal, microsoft copilot for startups in nepal, ltsc, office ltsc nepal login, office offline, microsoft ltsc, office ltsc nepal price, ltsc licensing, ltsc subscription, office ltsc download, office offline activation, office 365 offline setup, microsoft ltsc for business, ltsc for companies, microsoft defender in nepal, microsoft defender antivirus, defender microsoft​, antivirus software, microsoft antivirus, windows antivirus, antivirus with vpn, nepali antivirus, microsoft defender download​, microsoft defender for endpoint, microsoft defender for business, buy antivirus in nepal, microsoft defender license pricing, nest nepal microsoft defender, power bi, power bi download, microsoft power bi, power bi dashboard, ms power bi, power bi pricing, power bi server, power bi alternatives, power bi license cost, power bi microsoft teams, microsoft power bi for mac, data management and visualization, data analysis and visualization, business intelligence vs data analytics, open-source data visualization tools like tableau, data visualization in data science",
  description:
    "Buy Microsoft 365, Copilot, and Power BI through Nest Nepal: your trusted Microsoft Partner in Nepal for licensed software, expert support, and enterprise tools.",
  alternates: {
    canonical: "microsoft-partner-in-nepal/",
  },

  openGraph: {
    title: "Microsoft Partner in Nepal – Buy Office 365, Copilot & More",
    description:
      "Buy Microsoft 365, Copilot, and Power BI through Nest Nepal: your trusted Microsoft Partner in Nepal for licensed software, expert support, and enterprise tools.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-partner-in-nepal/",
  },
};

const page = () => {
  return (
    <div>
      <Header />
      <SEOSchema />
      <Hero />
      <Why />
      <Services />
      <Partner />
      <Related />
      <Benifits />
      <Workspace />
      <Business />
      <DefenderComparison />
      <Insite />
      <Testimonials />
      <FAQS />
      <Footer />
    </div>
  );
};

export default page;
