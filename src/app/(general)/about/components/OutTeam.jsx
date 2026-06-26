import React from 'react';
import Image from 'next/image';


export default function OurTeam() {
  // Mock data structure matching Group 1171275350.png
  const departments = [
    {
      title: 'Management',
      members: Array.from({ length: 4 }, (_, i) => ({
        id: `mgmt-${i}`,
        name: 'Brad Pitt',
        role: 'Sales Lead',
      })),
    },
    {
      title: 'Sales Department',
      members: Array.from({ length: 4 }, (_, i) => ({
        id: `sales-${i}`,
        name: 'Brad Pitt',
        role: 'Sales Lead',
      })),
    },
    {
      title: 'Development Department',
      members: [
        {
          id:1,
          name:"Surendra Upreti",
          role:"Front-End Developer",
          imageSrc:"https://res.cloudinary.com/dltfmxs9j/image/upload/v1782465148/WhatsApp_Image_2026-06-26_at_14.55.13_sifp5y.jpg"
        },
        {
          id:2,
          name:"Nikhil Limbu",
          role:"Front-End Intern",
          imageSrc:"https://res.cloudinary.com/dltfmxs9j/image/upload/v1782465143/WhatsApp_Image_2026-06-26_at_14.55.13_1_yg0ebk.jpg"
        },
        {
          id:3,
          name:"Basant Bhatt",
          role:"Front-End Intern",
          imageSrc:"https://res.cloudinary.com/dltfmxs9j/image/upload/v1782465143/WhatsApp_Image_2026-06-26_at_14.55.12_1_pi2c4j.jpg"
        },
        
        {
          id:4,
          name:"Prashant Joshi",
          role:"SEO Executive",
          imageSrc:"https://res.cloudinary.com/dltfmxs9j/image/upload/v1782465146/WhatsApp_Image_2026-06-26_at_14.55.05_2_elipkf.jpg"

        },
        {

        }
      ]
    },
    {
      title: 'Tech Department',
      members: Array.from({ length: 4 }, (_, i) => ({
        id: `tech-${i}`,
        name: 'Brad Pitt',
        role: 'Sales Lead',
      })),
    },
  ];

  return (
    <section className="w-full container mx-auto px-4  py-12 bg-white sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div className="text-center mb-10">
        <h1 className="t">
          Our Team
        </h1>
      </div>

      {/* Departments Stack */}
      <div className="space-y-16">
        {departments.map((dept) => (
          <div key={dept.title} className="space-y-6">
            {/* Department Title */}
            <h2 className="text-2xl lg:text-[32px] font-medium text-gray-900 tracking-tight">
              {dept.title}
            </h2>

            {/* Grid layout matching the 4-column wireframe */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8">
              {dept.members.map((member) => (
                <div key={member.id} className="group flex flex-col space-y-3">
                  {/* Image/Avatar Container */}
                  <div className="relative aspect-[4/5] w-full rounded-xl bg-[#F8F9FA] overflow-hidden transition-all duration-300 group-hover:shadow-md">
                    {member.imageSrc ? (
                      <Image
                        src={member.imageSrc}
                        alt={member.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        priority={dept.title === 'Management'}
                      />
                    ) : (
                      /* Placeholder block that precisely matches the subtle gray tones in Group 1171275350.png */
                      <div className="w-full h-full bg-[#F5F5F5] transition-colors duration-300 group-hover:bg-[#EAEAEA]" />
                    )}
                  </div>

                  {/* Member Meta Info */}
                  <div className="flex flex-col space-y-0.5 pl-1">
                    <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 leading-tight">
                      {member.name}
                    </h3>
                    <p className=" text-xl sm:text-xl font-normal text-gray-500">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}