import Image from 'next/image'
import React from 'react'

function page() {
  return (
    <div className='container'>
        <div className='grid grid-cols-1 lg:grid-cols-2 bg-[url("/images/cloud-hosting/adobeplan/adobebg.png")] bg-cover bg-right
         h-[500px] md:h-[600px] '>
            <div className='text-white flex flex-col justify-center items-center w-full  '>
                <div className='lg:w-11/12 flex flex-col gap-y-5  pl-6 text-left'>
                    <div><span className='font-poppins font-semibold bg-[#FFD6D6] text-[#77362C] px-3 py-2 text-sm'>Adobe for teams</span></div>
                    <h1 className='font-montserrat font-bold text-4xl'>Explore the <span className='text-[#83001A]'>Power</span > of <span className='text-[#83001A]' >Adobe</span>: Creative Solutions for Every Need</h1>
                    <p className='font-dmsans tracking-wider text-sm'>High-performance NVMe-SSD, robust security, scalable solutions, and 24/7 WordPress support.</p>
                    <ul
              className={
                "flex gap-x-8 text-sm leading-5 tracking-wider text-white pb-4 md:max-w-2xl font-dmsans   " 

              }
            >
              <div>
                <li className="flex py-4 gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/adobeplan/email.svg"
                    alt="email"
                    className=''
                  />
                  Email Archiving
                </li>
                <li className="flex gap-x-1">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/adobeplan/effortless.svg"
                    alt="email"
                  />
                  Effortless Migration
                </li>
              </div>
              <div>
                <li className="flex py-4 gap-x-1 ">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/adobeplan/fort.svg"
                    alt="email"
                    className=""
                  />{" "}
                  Fortified
                </li>
                <li className="flex gap-x-1 ">
                  <Image
                    width={18}
                    height={18}
                    src="/images/cloud-hosting/adobeplan/brand.svg"
                    alt="email"
                  />
                  Branded Email
                </li>
              </div>
            </ul>
                <div className="sm:max-md:flex my-4 font-dmsans">
                  <button className='bg-white px-7 py-3 text-sm text-black font-medium'>Contact Us</button>
                  <button className=' px-10 py-4 text-sm '>WhatsApp Us &#8599;</button>
                  </div>
                  </div>
            </div>
            <div className='hidden lg:flex items-end justify-center h-full pb-10'>
                <Image height={509} width={600} alt='photoshop' src="/images/cloud-hosting/adobeplan/photoshop.png"/>
            </div>
        </div>
    </div>
  )
}

export default page