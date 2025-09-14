import { dmsansfont } from "@/components/font/dmsans";
import { montserratfont } from "@/components/font/montserrat";
import Image from "next/image";

const OurTeam = () => {
  const people = [
    {
      name: "Kushal Kafle",
      role: "C.E.O",
      imgSrc: "/images/optimized/team/kushal-kafle.jpeg",
    },
    {
      name: "Subash Kandel",
      role: "C.O.O",
      imgSrc: "/images/optimized/team/subash-kandel.jpg",
    },
    {
      name: "Nimesh Pokhrel",
      role: "C.T.O",
      imgSrc: "/images/optimized/team/nimesh-pokhrel.png",
    },
    {
      name: "Deepika Tuladhar",
      role: "Human Resource",
      imgSrc: "/images/optimized/team/deepika.jpg",
    },
    {
      name: "Eliza Chaudhary",
      role: "Finance",
      imgSrc: "/images/optimized/team/eliza.jpg",
    },
    {
      name: "Jayesh Rawal",
      role: "Graphics Designer",
      imgSrc: "/images/optimized/team/jayeshr.jpg",
    },
    {
      name: "Ayush Raj Shrestha",
      role: "UI/UX Designer",
      imgSrc: "/images/optimized/team/ayushrs.jpg",
    },
    // {
    //   name: "Abhishek Shrestha",
    //   role: "UI / UX Intern",
    //   imgSrc: "/images/optimized/team/abhishek.jpg",
    // },
    {
      name: "Nishant Neupane",
      role: "Software Developer",
      imgSrc: "/images/optimized/team/nishantn.jpg",
    },

    {
      name: "Suraj Pandit",
      role: "Software Developer",
      imgSrc: "/images/optimized/team/surajp.jpg",
    },
    {
      name: "Praptee Paudyal",
      role: "Frontend Intern",
      imgSrc: "/images/optimized/team/Praptee-paudyal.png",
    },
    {
      name: "Laxmi Pandey",
      role: "Frontend Intern",
      imgSrc: "/images/optimized/team/laxmii.jpg",
    },
    {
      name: "Biplab",
      role: "WordPress Developer",
      imgSrc: "/images/optimized/team/biplav.jpg",
    },
    {
      name: "Sonam Lama",
      role: "SEO Executive",
      imgSrc: "/images/optimized/team/sonam.jpg",
    },

    // {
    //   name: "Saksham Kafle",
    //   role: "Backend Intern",
    //   imgSrc: "/images/team/saksham-kafle.jpg",
    // },
    {
      name: "Subash Neupane",
      role: "DevOps & Server Admin",
      imgSrc: "/images/optimized/team/subash.jpeg",
    },
    // {
    //   name: "Himanshu Mahato",
    //   role: "Server Admin",
    //   imgSrc: "/images/team/himanshu.jpg",
    // },
    {
      name: "Rohan KC",
      role: "Server Admin",
      imgSrc: "/images/optimized/team/rohan.png",
    },
    // {
    //   name: "Roshan",
    //   role: "Server Admin",
    //   imgSrc: "/images/optimized/team/roshan.jpg",
    // },
    {
      name: "Arju Bhatta",
      role: "Server Admin Intern",
      imgSrc: "/images/optimized/team/arju-bhatta.jpg",
    },
    {
      name: "Arju Bhatta",
      role: "Server Admin Intern",
      imgSrc: "/images/optimized/team/upasna.jpg",
    },
    // {
    //   name: "Ananta",
    //   role: "Server Admin",
    //   imgSrc: "/images/team/ananta.jpeg",
    // },
    {
      name: "Bhargav",
      role: "Product Manager",
      imgSrc: "/images/optimized/team/bhargav.jpg",
    },
    {
      name: "Dipesh",
      role: "Sales Lead",
      imgSrc: "/images/optimized/team/dipesh.jpg",
    },
    // {
    //   name: "Prasiddha Bogati",
    //   role: "Business Development Officer",
    //   imgSrc: "/images/team/prasiddha.jpg",
    // },
    {
      name: "Adamya Neaupane",
      role: "Business Development Officer",
      imgSrc: "/images/optimized/team/adamya.jpg",
    },

    {
      name: "Reema Shrestha",
      role: "Business Development Officer",
      imgSrc: "/images/optimized/team/reema-shrestha.jpeg",
    },
    {
      name: "Neelayam Kandel",
      role: "Business Development Officer",
      imgSrc: "/images/optimized/team/neelayam.jpeg",
    },
    {
      name: "Aryan Pal",
      role: "Business Development Officer",
      imgSrc: "/images/optimized/team/aryan.jpg",
    },
    {
      name: "Sadikshya",
      role: "Business Development Officer",
      imgSrc: "/images/optimized/team/sadikshya-ranabhatta.jpg",
    },
    {
      name: "Nishant Bohora",
      role: "Business Development Officer",
      imgSrc: "/images/optimized/team/nishant.jpg",
    },
    {
      name: "Somita Rokha",
      role: "Customer Support",
      imgSrc: "/images/optimized/team/somita-rokkha.jpeg",
    },
    {
      name: "Sanisha",
      role: "Customer Support",
      imgSrc: "/images/optimized/team/sanisha-sapkota.jpeg",
    },
    // {
    //   name: "Sahaj Maharjan",
    //   role: "Product Manager Intern",
    //   imgSrc: "/images/team/sahajm.jpeg",
    // },
    {
      name: "Bigyan",
      role: "Logistics",
      imgSrc: "/images/optimized/team/bigyan.jpeg",
    },
  ];

  return (
    <div className="container py-12">
      <div className="text-center pb-10 ">
        <h2
          className={
            "font-[700] sm:font-bold text-[22px] sm:text-4xl md:text-6xl leading-[44px] md:leading-tight tracking-wider " +
            montserratfont
          }
        >
          Meet Our Team
        </h2>
        <h3
          className={
            "text-sm sm:text-base md:text-lg leading-6 tracking-wide py-2 text-[#393939] " +
            dmsansfont
          }
        >
          Get to know the faces behind the services and discover the expertise
          that drives our company forward.
        </h3>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mx-auto">
        {people.map((person, index) => (
          <div
            key={index}
            className="flex flex-col justify-end relative text-center shadow-lg rounded-xl overflow-hidden h-[250px] lg:h-[350px] transition-all duration-300 hover:translate-y-[-5px] ease-in-out group"
          >
            <Image
              src={person.imgSrc}
              alt={person.name}
              layout="fill"
              objectFit="cover"
              className="absolute inset-0 "
            />
            <div className="bg-gradient-to-t from-[rgba(0,0,0,0.9)] to-transparent h-[250px] lg:h-[350px] w-full relative z-[1] flex items-end justify-center group-hover:opacity-0 transition-all ease-in-out duration-300">
              <div className="flex items-center text-white py-4 font-semibold text-[16px]">
                {person.role}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurTeam;
