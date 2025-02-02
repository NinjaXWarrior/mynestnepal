"use client";

import { dmsansfont } from '@/components/font/dmsans';
import { montserratfont } from '@/components/font/montserrat';
import { poppinsfont } from '@/components/font/poppins';
import { Check, MoveUpRight } from 'lucide-react';
import Image from 'next/image';
import "./NewHero.css"
function NewHero() {
  return (
    <div className='container'>
      <div className='grid lg:grid-cols-10 relative'>
        <div className='grid w-full lg:col-span-4'>
          <div className='flex flex-col justify-center'>
            <div className='py-4'>
              <span className={'text-sm  font-[500] bg-[#FFF3C7] text-[#E9BC34] px-2 py-1 rounded-md ' + poppinsfont}>
                Tomcat Hosting in Nepal
              </span>
            </div>
            <h1
              className={
                'font-bold text-4xl md:text-5xl md:text-nowrap md:flex-nowrap py-2 md:leading-[52px] ' +
                montserratfont
              }
            >
              Enhance your <span className='text-[#E9BC34]'>Tomcat</span> <br />
              Hosting Experience
            </h1>
            <ul
              className={
                'text-[#242424] flex flex-col gap-y-2 text-sm md:leading-7 tracking-wider py-3 ' +
                dmsansfont
              }
            >
              <li className='flex'>
                <span className='flex items-center px-1'>
                  <Check size={18} />
                </span>
                Server Optimized for Node.js applications.
              </li>
              <li className='flex'>
                <span className='flex items-center px-1'>
                  <Check size={18} />
                </span>
                Easily scale resources as your app grows.
              </li>
              <li className='flex'>
                <span className='flex items-center px-1'>
                  <Check size={18} />
                </span>
                Protect your app with advanced security features.
              </li>
            </ul>

            <div className='flex my-4 xl:mx-2'>
              <button
                className={
                  'bg-black text-white text-nowrap font-medium md:text-sm py-3 rounded-lg px-6 ' +
                  dmsansfont
                }
              >
                Check Plans
              </button>
              <div className='flex'>
                <button
                  className={
                    'text-sm text-[#242424] tracking-wider text-nowrap ml-2 xl:ml-8 flex items-center md:mr-2 gap-4 ' +
                    dmsansfont
                  }
                >
                  Get a quotation
                  <span className=''>
                    <MoveUpRight size={14} />
                  </span>
                </button>
              </div>
            </div>

            <div className={'md:flex items-center py-2 rounded-lg ' + dmsansfont}>
              <div className='text-left sm:text-center'>
                <p className='text-4xl font-bold py-2 sm:px-8 md:border-r-2 border-black'>10k+</p>
                <p className='text-sm text-[#242424]'>Clients Served</p>
              </div>
              <div className='text-left sm:text-center'>
                <p className='text-4xl font-bold py-2 sm:px-8 md:border-r-2 border-black'>30k+</p>
                <p className='text-sm text-[#242424]'>Websites Hosted</p>
              </div>
              <div className='text-left sm:text-center'>
                <p className='text-4xl font-bold py-2 sm:px-8'>390</p>
                <p className='text-sm text-[#242424]'>Resources</p>
              </div>
            </div>
          </div>
        </div>
        <div className='lg:col-span-6 relative'>
          <div className='xl:flex hidden justify-end h-full w-full'>
            <Image
              width={900}
              height={800}
              src={'/images/hosting/tomcat.png'}
              alt='hero girl'
              className=''
            />
          </div>
        </div>
      </div>

      <div className='absolute left-[64%] top-[480px] bg-[#FBFBEA] rounded-lg p-6 hidden xl:flex items-center space-x-3 max-w-96 gradient-border'>
        <div className=''>
          <div className='object-contain px-1'>
            <Image width={73} height={73} src='/images/hosting/phonecall.svg' alt='phone' />
          </div>
        </div>

        <div className={'flex-1 ' + dmsansfont}>
          <h2 className='text-sm font-bold'>Book appointment</h2>
          <p className='text-[10.7px] font-medium my-2 text-[#393939]'>
            Speak with our experts about your goals
          </p>
          <button className='bg-[#E9BC34] text-white font-semibold px-4 py-2 rounded-sm text-xs hover:bg-yellow-600 transition duration-300'>
            Schedule Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewHero;
