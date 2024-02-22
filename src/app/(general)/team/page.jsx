import Employee from "./components/Employee";
import Hero from "./components/Hero";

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
      <Hero />
      <section class="px-4 lg:px-16 py-20 text-[#212529] text-center">
        <p class="text-[#1d2a3b] font-light capitalize text-lg">
          the team behind nest nepal
        </p>

        <p class="font-black text-4xl md:text-6xl font-['source_serif_pro'] mt-5 capitalize text-[#242424]">
          we, with passion
        </p>

        <div class="mt-16 flex flex-wrap gap-8 justify-center text-white capitalize">
          <Employee
            Name="Kushal Kafle"
            Position="Chief Executive Officer"
            Picture="/images/team/kushal-kafle.jpeg"
          />
          <Employee
            Name="Abiral Lamsal"
            Position="Chief Technology Officer"
            Picture="/images/team/abi-lamsal.jpeg"
          />
          <Employee
            Name="subas kandel"
            Position="chief operating officer"
            Picture="/images/team/subas-kadel.jpeg"
          />

          <Employee
            Name="tirupati pandey"
            Position="Manager / HR"
            Picture="/images/team/tirupati.png"
          />
          <Employee
            Name="Nimesh K. Pokhrel"
            Position="Software Developer"
            Picture="/images/team/nimesh-pokhrel.png"
          />
          <Employee
            Name="Nikesh Singh"
            Position="Chartered Accountant"
            Picture="/images/team/nikesh-singh.jpeg"
          />
          <Employee
            Name="Abishek Ghorashini"
            Position="Finance Head"
            Picture="/images/team/abishek.jpg"
          />
          <Employee
            Name="Saugat pyakurel"
            Position="Business Development Officer"
            Picture="/images/team/saugat.jpeg"
          />
          <Employee
            Name="Himanshu Mahato"
            Position="Jr. Technical Support"
            Picture="/images/team/himanshu.jpg"
          />
          <Employee
            Name="Susheel Khadka"
            Position="UI / UX Designer"
            Picture="/images/team/susheel-khadka.jpg"
          />
          <Employee
            Name="Alex Chaudhary"
            Position="Backend Intern"
            Picture="/images/team/alex.jpg"
          />
          {/* <Employee
            Name="Sandesh"
            Position="Frontend Intern"
            Picture="/images/team/susheel-khadka.jpg"
          /> */}
          <Employee
            Name="Laxman Jonchhen"
            Position="Software Developer"
            Picture="/images/team/laxman.jpg"
          />
          <Employee
            Name="Loonibha Tuladhar"
            Position="Business Development Officer"
            Picture="/images/team/loonibha.jpeg"
          />
          <Employee
            Name="Prajwol Gainju"
            Position="SEO Executive"
            Picture="/images/team/prajwol.jpg"
          />
          <Employee
            Name="Smriti Waiba"
            Position="Business Development Officer"
            Picture="/images/team/smriti.jpg"
          />
          <Employee
            Name="Nabil Tiwari"
            Position="Tech Support"
            Picture="/images/team/nabin.jpeg"
          />
          <Employee
            Name="Anisha Rai"
            Position="Business Development Officer"
            Picture="/images/team/anisha.jpg"
          />
          <Employee
            Name="Pranav Tamrakar"
            Position="Business Development Officer"
            Picture="/images/team/pranav.jpg"
          />
          <Employee
            Name="Nishant Bohora"
            Position="Business Development Officer"
            Picture="/images/team/nishant.jpg"
          />
        </div>
      </section>
    </>
  );
}
