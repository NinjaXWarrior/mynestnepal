import Hero from "./components/Hero";
import Team from "./components/Team";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title:
    "Our Team | Nest Nepal - Meet Our Dedicated Professionals Driving Excellence",
  description:
    "Meet the exceptional team at Nest Nepal - a group of dedicated professionals with diverse expertise, united by the pursuit of excellence in all endeavors.",
  keywords:
    "Our Team, Dedicated Professionals, Expertise, Excellence, Meet the Team, Collaborators, Team Members, Professionalism, Skill Diversity, Excellence Driven",

  openGraph: {
    title:
      "Our Team | Nest Nepal - Meet Our Dedicated Professionals Driving Excellence",
    description:
      "Meet the exceptional team at Nest Nepal - a group of dedicated professionals with diverse expertise, united by the pursuit of excellence in all endeavors.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      {/* <Hero />
			<Team /> */}
    </>
  );
}
