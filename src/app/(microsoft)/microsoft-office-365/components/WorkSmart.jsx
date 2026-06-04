import Image from 'next/image';
import React from 'react';


export default function MicrosoftFeatures() {
    const features = [
        {
            title: "Track Business Metrics",
            description: "Monitor important business metrics, track growth, and view performance insights from one easy-to-use dashboard.",
            image: "/revamp/microsoft/create.webp"
        },
        {
            title: "Create Business Documents",
            description: "Write proposals, reports, and business documents with Microsoft Word while keeping everything organized and easy to access.",
            image: "/revamp/microsoft/files.webp"
        },
        {
            title: "Fast Slide Creation",
            description: "Turn notes, ideas, and meeting summaries into professional PowerPoint presentations in just a few clicks.",
            image: "/revamp/microsoft/Slides.webp"
        },
        {
            title: "Smart Data Analysis",
            description: "Organize financial records, track sales performance, and transform complex data into clear insights with powerful Excel tools.",
            image: "/revamp/microsoft/Brainstorm.webp"
        }
    ];

    return (
        <section className=" min-h-screen py-12 px-4 sm:px-6 lg:px-8 ">
            <div className="container mx-auto text-center">

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
                    Work smarter across
                </h2>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900">
                    <div className="flex items-center gap-1.5 mr-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <path d="M7.5 27.575L19.1667 13.3333L32.5 22.5876V32.0833C32.5 33.6941 31.1942 34.9999 29.5833 34.9999H12.5C9.73856 34.9999 7.5 32.7614 7.5 29.9999V27.575Z" fill="url(#paint0_radial_56871_3785)" />
                            <path d="M7.5 17.5321C7.5 15.4611 9.17894 13.7821 11.25 13.7821H28.2407L32.5 11.6667V22.0834C32.5 23.6942 31.1942 25.0001 29.5833 25.0001H12.5C9.73856 25.0001 7.5 27.2386 7.5 30.0001V17.5321Z" fill="url(#paint1_linear_56871_3785)" />
                            <path d="M7.5 17.5321C7.5 15.4611 9.17894 13.7821 11.25 13.7821H28.2407L32.5 11.6667V22.0834C32.5 23.6942 31.1942 25.0001 29.5833 25.0001H12.5C9.73856 25.0001 7.5 27.2386 7.5 30.0001V17.5321Z" fill="url(#paint2_radial_56871_3785)" fillOpacity="0.6" />
                            <path d="M7.5 17.5321C7.5 15.4611 9.17894 13.7821 11.25 13.7821H28.2407L32.5 11.6667V22.0834C32.5 23.6942 31.1942 25.0001 29.5833 25.0001H12.5C9.73856 25.0001 7.5 27.2386 7.5 30.0001V17.5321Z" fill="url(#paint3_radial_56871_3785)" fillOpacity="0.1" />
                            <path d="M7.5 10C7.5 7.23856 9.73856 5 12.5 5H29.5833C31.1942 5 32.5 6.30583 32.5 7.91667V12.0833C32.5 13.6942 31.1942 15 29.5833 15H12.5C9.73856 15 7.5 17.2386 7.5 20V10Z" fill="url(#paint4_linear_56871_3785)" />
                            <path d="M7.5 10C7.5 7.23856 9.73856 5 12.5 5H29.5833C31.1942 5 32.5 6.30583 32.5 7.91667V12.0833C32.5 13.6942 31.1942 15 29.5833 15H12.5C9.73856 15 7.5 17.2386 7.5 20V10Z" fill="url(#paint5_radial_56871_3785)" fillOpacity="0.8" />
                            <path d="M13.959 19.1667H6.04232C4.54655 19.1667 3.33398 20.3793 3.33398 21.8751V29.7917C3.33398 31.2875 4.54655 32.5001 6.04232 32.5001H13.959C15.4548 32.5001 16.6673 31.2875 16.6673 29.7917V21.8751C16.6673 20.3793 15.4548 19.1667 13.959 19.1667Z" fill="url(#paint6_radial_56871_3785)" />
                            <path d="M13.959 19.1667H6.04232C4.54655 19.1667 3.33398 20.3793 3.33398 21.8751V29.7917C3.33398 31.2875 4.54655 32.5001 6.04232 32.5001H13.959C15.4548 32.5001 16.6673 31.2875 16.6673 29.7917V21.8751C16.6673 20.3793 15.4548 19.1667 13.959 19.1667Z" fill="url(#paint7_radial_56871_3785)" fillOpacity="0.65" />
                            <path d="M14.5706 22.0239L12.9295 29.642L10.968 29.643L9.99914 25.0715L8.98503 29.643H7.0047L5.42773 22.0248H7.0452L8.0182 27.0525L8.98503 22.0248H10.968L11.9801 27.0525L12.9295 22.0248L14.5706 22.0239Z" fill="white" />
                            <defs>
                                <radialGradient id="paint0_radial_56871_3785" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(31.7712 34.9994) scale(39.6444 16.7912)">
                                    <stop offset="0.180414" stopColor="#1657F4" />
                                    <stop offset="0.574542" stopColor="#0036C4" />
                                </radialGradient>
                                <linearGradient id="paint1_linear_56871_3785" x1="7.5" y1="20.8334" x2="26.6456" y2="20.8334" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#66C0FF" />
                                    <stop offset="0.25606" stopColor="#0094F0" />
                                </linearGradient>
                                <radialGradient id="paint2_radial_56871_3785" cx="0" cy="0" r="1" gradientTransform="matrix(-16.8587 17.7368 -37.0566 -48.4904 32.5 12.2632)" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.140259" stopColor="#D471FF" />
                                    <stop offset="0.830508" stopColor="#509DF5" stopOpacity="0" />
                                </radialGradient>
                                <radialGradient id="paint3_radial_56871_3785" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(28.8426 24.3591) rotate(90) scale(15.5128 84.7056)">
                                    <stop offset="0.283333" stopColor="#4F006F" stopOpacity="0" />
                                    <stop offset="1" stopColor="#4F006F" />
                                </radialGradient>
                                <linearGradient id="paint4_linear_56871_3785" x1="7.5" y1="12.5" x2="32.4932" y2="12.9128" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#9DEAFF" />
                                    <stop offset="0.201276" stopColor="#3BD5FF" />
                                </linearGradient>
                                <radialGradient id="paint5_radial_56871_3785" cx="0" cy="0" r="1" gradientTransform="matrix(-23.9351 5.58961 -14.9983 -56.9511 32.5 5.48803)" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.0606583" stopColor="#E4A7FE" />
                                    <stop offset="0.538869" stopColor="#E4A7FE" stopOpacity="0" />
                                </radialGradient>
                                <radialGradient id="paint6_radial_56871_3785" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(3.33398 19.1667) rotate(45) scale(18.8562)">
                                    <stop offset="0.0811439" stopColor="#367AF2" />
                                    <stop offset="0.871875" stopColor="#001A8F" />
                                </radialGradient>
                                <radialGradient id="paint7_radial_56871_3785" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(10.0007 27.1667) rotate(90) scale(9.33333 10.6375)">
                                    <stop offset="0.586954" stopColor="#2763E5" stopOpacity="0" />
                                    <stop offset="0.973806" stopColor="#58AAFE" />
                                </radialGradient>
                            </defs>
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <path d="M7.5 14.5833C7.5 12.5122 9.17894 10.8333 11.25 10.8333H32.5V32.4999C32.5 33.8806 31.3807 34.9999 30 34.9999H12.5C9.73856 34.9999 7.5 32.7614 7.5 29.9999V14.5833Z" fill="url(#paint0_radial_56871_3796)" />
                            <path d="M7.5 14.5833C7.5 12.5122 9.17894 10.8333 11.25 10.8333H32.5V32.4999C32.5 33.8806 31.3807 34.9999 30 34.9999H12.5C9.73856 34.9999 7.5 32.7614 7.5 29.9999V14.5833Z" fill="url(#paint1_radial_56871_3796)" fillOpacity="0.7" />
                            <path d="M7.5 18.75C7.5 16.6789 9.17894 15 11.25 15H22.5C21.1193 15 20 16.1193 20 17.5V22.5C20 23.8807 18.8807 25 17.5 25H12.5C9.73856 25 7.5 27.2386 7.5 30V18.75Z" fill="url(#paint2_linear_56871_3796)" />
                            <path d="M7.5 18.75C7.5 16.6789 9.17894 15 11.25 15H22.5C21.1193 15 20 16.1193 20 17.5V22.5C20 23.8807 18.8807 25 17.5 25H12.5C9.73856 25 7.5 27.2386 7.5 30V18.75Z" fill="url(#paint3_linear_56871_3796)" fillOpacity="0.3" />
                            <path d="M7.5 10C7.5 7.23856 9.73856 5 12.5 5H22.5V15H12.5C9.73856 15 7.5 17.2386 7.5 20V10Z" fill="url(#paint4_linear_56871_3796)" />
                            <path d="M7.5 10C7.5 7.23856 9.73856 5 12.5 5H22.5V15H12.5C9.73856 15 7.5 17.2386 7.5 20V10Z" fill="url(#paint5_radial_56871_3796)" />
                            <path d="M7.5 10C7.5 7.23856 9.73856 5 12.5 5H22.5V15H12.5C9.73856 15 7.5 17.2386 7.5 20V10Z" fill="url(#paint6_linear_56871_3796)" />
                            <path d="M22.5 5H30C31.3807 5 32.5 6.11929 32.5 7.5V12.5C32.5 13.8807 31.3807 15 30 15H22.5C21.1193 15 20 13.8807 20 12.5V7.5C20 6.11929 21.1193 5 22.5 5Z" fill="url(#paint7_radial_56871_3796)" />
                            <path d="M13.959 19.1667H6.04232C4.54655 19.1667 3.33398 20.3793 3.33398 21.8751V29.7917C3.33398 31.2875 4.54655 32.5001 6.04232 32.5001H13.959C15.4548 32.5001 16.6673 31.2875 16.6673 29.7917V21.8751C16.6673 20.3793 15.4548 19.1667 13.959 19.1667Z" fill="url(#paint8_radial_56871_3796)" />
                            <path d="M13.959 19.1667H6.04232C4.54655 19.1667 3.33398 20.3793 3.33398 21.8751V29.7917C3.33398 31.2875 4.54655 32.5001 6.04232 32.5001H13.959C15.4548 32.5001 16.6673 31.2875 16.6673 29.7917V21.8751C16.6673 20.3793 15.4548 19.1667 13.959 19.1667Z" fill="url(#paint9_radial_56871_3796)" fillOpacity="0.3" />
                            <path d="M13.5042 29.6427H11.449L10.1585 27.2146C10.1125 27.1296 10.0771 27.0623 10.0523 27.0127C10.031 26.9596 10.008 26.8994 9.98325 26.8321H9.96203C9.93014 26.9171 9.90003 26.9862 9.87175 27.0393C9.84342 27.0925 9.80975 27.158 9.77081 27.2359L8.43253 29.6427H6.49414L8.8202 25.8279L6.65347 22.0237H8.68214L9.82925 24.1915C9.87525 24.28 9.9142 24.358 9.94608 24.4252C9.98147 24.489 10.0169 24.5651 10.0523 24.6537H10.0735C10.1231 24.551 10.162 24.4695 10.1904 24.4093C10.2223 24.3491 10.2647 24.2694 10.3178 24.1702L11.5074 22.0237H13.4405L11.2419 25.7695L13.5042 29.6427Z" fill="white" />
                            <defs>
                                <radialGradient id="paint0_radial_56871_3796" cx="0" cy="0" r="1" gradientTransform="matrix(-23.6111 -24.8379 19.8947 -17.665 32.5 37.0138)" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.0647233" stopColor="#379539" />
                                    <stop offset="0.422149" stopColor="#297C2D" />
                                    <stop offset="0.703448" stopColor="#15561C" />
                                </radialGradient>
                                <radialGradient id="paint1_radial_56871_3796" cx="0" cy="0" r="1" gradientTransform="matrix(-9.98261 -9.64989 7.7295 -7.46878 15.1389 19.5601)" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#073B10" />
                                    <stop offset="0.992234" stopColor="#084A13" stopOpacity="0" />
                                </radialGradient>
                                <linearGradient id="paint2_linear_56871_3796" x1="7.5" y1="22.5" x2="18.9873" y2="22.5" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#52D17C" />
                                    <stop offset="0.328512" stopColor="#4AA647" />
                                </linearGradient>
                                <linearGradient id="paint3_linear_56871_3796" x1="18.75" y1="15" x2="18.75" y2="25.4189" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#29852F" />
                                    <stop offset="0.499968" stopColor="#4AA647" stopOpacity="0" />
                                </linearGradient>
                                <linearGradient id="paint4_linear_56871_3796" x1="8.0525" y1="17.1579" x2="21.912" y2="5.13736" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#66D052" />
                                    <stop offset="1" stopColor="#85E972" />
                                </linearGradient>
                                <radialGradient id="paint5_radial_56871_3796" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(21.96 11.3862) rotate(180) scale(7.51567 15.9117)">
                                    <stop offset="0.292495" stopColor="#4EB43B" />
                                    <stop offset="1" stopColor="#72CC61" stopOpacity="0" />
                                </radialGradient>
                                <linearGradient id="paint6_linear_56871_3796" x1="14.2622" y1="11.9936" x2="7.5" y2="11.9936" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.183694" stopColor="#C0E075" stopOpacity="0" />
                                    <stop offset="1" stopColor="#D1EB95" />
                                </linearGradient>
                                <radialGradient id="paint7_radial_56871_3796" cx="0" cy="0" r="1" gradientTransform="matrix(-14.0924 -11.3995 11.5578 -13.8994 34.0924 16.3995)" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.439983" stopColor="#79E96D" />
                                    <stop offset="1" stopColor="#D0EB76" />
                                </radialGradient>
                                <radialGradient id="paint8_radial_56871_3796" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(3.33398 19.1667) rotate(45) scale(18.8562 53.6784)">
                                    <stop stopColor="#20A85E" />
                                    <stop offset="0.94375" stopColor="#09442A" />
                                </radialGradient>
                                <radialGradient id="paint9_radial_56871_3796" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(10.0007 27.1667) rotate(90) scale(9.33333 10.75)">
                                    <stop offset="0.580357" stopColor="#33A662" stopOpacity="0" />
                                    <stop offset="0.973806" stopColor="#98F0B0" />
                                </radialGradient>
                            </defs>
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <path d="M19.9986 35.625C28.6273 35.625 35.6222 28.6294 35.6222 20C35.6222 11.3706 28.6273 4.375 19.9986 4.375C11.3699 4.375 4.375 11.3706 4.375 20C4.375 28.6294 11.3699 35.625 19.9986 35.625Z" fill="url(#paint0_linear_56871_3809)" />
                            <path d="M19.9986 35.625C28.6273 35.625 35.6222 28.6294 35.6222 20C35.6222 11.3706 28.6273 4.375 19.9986 4.375C11.3699 4.375 4.375 11.3706 4.375 20C4.375 28.6294 11.3699 35.625 19.9986 35.625Z" fill="url(#paint1_radial_56871_3809)" />
                            <path d="M19.9986 35.625C28.6273 35.625 35.6222 28.6294 35.6222 20C35.6222 11.3706 28.6273 4.375 19.9986 4.375C11.3699 4.375 4.375 11.3706 4.375 20C4.375 28.6294 11.3699 35.625 19.9986 35.625Z" fill="url(#paint2_radial_56871_3809)" fillOpacity="0.5" />
                            <path d="M20.0011 4.375C28.6296 4.37519 35.6245 11.3707 35.6245 20C35.6245 22.8706 34.8487 25.5594 33.498 27.8711L33.7519 27.3088C35.2982 23.8756 32.7851 19.9907 29.0197 19.9935L22.8014 19.9984C21.2555 19.9995 20.0012 18.7464 20.0011 17.2005V10.9709C20.0011 7.20406 16.1117 4.69353 12.6794 6.24511L12.1797 6.47133C14.4799 5.13847 17.1514 4.375 20.0011 4.375Z" fill="url(#paint3_linear_56871_3809)" />
                            <path d="M20.0011 4.375C28.6296 4.37519 35.6245 11.3707 35.6245 20C35.6245 22.8706 34.8487 25.5594 33.498 27.8711L33.7519 27.3088C35.2982 23.8756 32.7851 19.9907 29.0197 19.9935L22.8014 19.9984C21.2555 19.9995 20.0012 18.7464 20.0011 17.2005V10.9709C20.0011 7.20406 16.1117 4.69353 12.6794 6.24511L12.1797 6.47133C14.4799 5.13847 17.1514 4.375 20.0011 4.375Z" fill="url(#paint4_radial_56871_3809)" />
                            <path d="M20.0011 4.375C28.6296 4.37519 35.6245 11.3707 35.6245 20C35.6245 22.8706 34.8487 25.5594 33.498 27.8711L33.7519 27.3088C35.2982 23.8756 32.7851 19.9907 29.0197 19.9935L22.8014 19.9984C21.2555 19.9995 20.0012 18.7464 20.0011 17.2005V10.9709C20.0011 7.20406 16.1117 4.69353 12.6794 6.24511L12.1797 6.47133C14.4799 5.13847 17.1514 4.375 20.0011 4.375Z" fill="url(#paint5_radial_56871_3809)" fillOpacity="0.8" />
                            <path d="M20.0011 4.375C28.6296 4.37519 35.6245 11.3707 35.6245 20C35.6245 22.8706 34.8487 25.5594 33.498 27.8711L33.7519 27.3088C35.2982 23.8756 32.7851 19.9907 29.0197 19.9935L22.8014 19.9984C21.2555 19.9995 20.0012 18.7464 20.0011 17.2005V10.9709C20.0011 7.20406 16.1117 4.69353 12.6794 6.24511L12.1797 6.47133C14.4799 5.13847 17.1514 4.375 20.0011 4.375Z" fill="url(#paint6_radial_56871_3809)" />
                            <path d="M20.0011 4.375C28.6296 4.37519 35.6245 11.3707 35.6245 20C35.6245 22.8706 34.8487 25.5594 33.498 27.8711L33.7519 27.3088C35.2982 23.8756 32.7851 19.9907 29.0197 19.9935L22.8014 19.9984C21.2555 19.9995 20.0012 18.7464 20.0011 17.2005V10.9709C20.0011 7.20406 16.1117 4.69353 12.6794 6.24511L12.1797 6.47133C14.4799 5.13847 17.1514 4.375 20.0011 4.375Z" fill="url(#paint7_radial_56871_3809)" />
                            <path d="M13.959 19.1667H6.04232C4.54655 19.1667 3.33398 20.3793 3.33398 21.8751V29.7917C3.33398 31.2875 4.54655 32.5001 6.04232 32.5001H13.959C15.4548 32.5001 16.6673 31.2875 16.6673 29.7917V21.8751C16.6673 20.3793 15.4548 19.1667 13.959 19.1667Z" fill="url(#paint8_radial_56871_3809)" />
                            <path d="M13.959 19.1667H6.04232C4.54655 19.1667 3.33398 20.3793 3.33398 21.8751V29.7917C3.33398 31.2875 4.54655 32.5001 6.04232 32.5001H13.959C15.4548 32.5001 16.6673 31.2875 16.6673 29.7917V21.8751C16.6673 20.3793 15.4548 19.1667 13.959 19.1667Z" fill="url(#paint9_radial_56871_3809)" fillOpacity="0.3" />
                            <path d="M9.3501 27.1615V29.6427H7.63477V22.0237H10.2848C11.2336 22.0237 11.9559 22.2309 12.4515 22.6453C12.9507 23.0597 13.2003 23.6743 13.2003 24.489C13.2003 25.3285 12.9206 25.9837 12.3612 26.4548C11.8054 26.9259 11.0584 27.1615 10.1202 27.1615H9.3501ZM9.3501 23.3413V25.8438H10.067C10.4919 25.8438 10.8194 25.7322 11.0495 25.5091C11.2797 25.286 11.3947 24.9654 11.3947 24.5474C11.3947 24.1613 11.2814 23.8638 11.0548 23.6548C10.8318 23.4458 10.5114 23.3413 10.0936 23.3413H9.3501Z" fill="white" />
                            <defs>
                                <linearGradient id="paint0_linear_56871_3809" x1="18.4133" y1="3.38022" x2="-0.730378" y2="21.6941" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.0582736" stopColor="#FF7F48" />
                                    <stop offset="1" stopColor="#E5495B" />
                                </linearGradient>
                                <radialGradient id="paint1_radial_56871_3809" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(26.1745 13.4423) rotate(135) scale(31.3711 52.8018)">
                                    <stop offset="0.151523" stopColor="#AA1D2D" />
                                    <stop offset="0.380855" stopColor="#D12B18" stopOpacity="0.44" />
                                    <stop offset="0.601996" stopColor="#FF3C00" stopOpacity="0" />
                                </radialGradient>
                                <radialGradient id="paint2_radial_56871_3809" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(-1.07842 32.701) rotate(-25.2832) scale(29.7382 53.8752)">
                                    <stop offset="0.4067" stopColor="#FF66FB" />
                                    <stop offset="1" stopColor="#EA3D01" stopOpacity="0" />
                                </radialGradient>
                                <linearGradient id="paint3_linear_56871_3809" x1="22.958" y1="23.4769" x2="39.7745" y2="11.0131" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.310768" stopColor="#FF6E30" />
                                    <stop offset="0.634576" stopColor="#FFA05C" />
                                </linearGradient>
                                <radialGradient id="paint4_radial_56871_3809" cx="0" cy="0" r="1" gradientTransform="matrix(19.7698 4.14271 -5.33092 18.558 17.3756 21.8684)" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.78593" stopColor="#FFA05C" stopOpacity="0" />
                                    <stop offset="0.904889" stopColor="#FFCE84" />
                                </radialGradient>
                                <radialGradient id="paint5_radial_56871_3809" cx="0" cy="0" r="1" gradientTransform="matrix(17.0673 -11.1676 10.6872 16.3167 20.5445 19.7656)" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.295239" stopColor="#FF99E9" />
                                    <stop offset="0.727968" stopColor="#FF99E9" stopOpacity="0" />
                                </radialGradient>
                                <radialGradient id="paint6_radial_56871_3809" cx="0" cy="0" r="1" gradientTransform="matrix(14.2857 -16.3553 15.247 12.6918 18.2541 22.151)" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#FD6EF9" />
                                    <stop offset="0.637205" stopColor="#FF9944" />
                                    <stop offset="0.85186" stopColor="#FCC479" />
                                </radialGradient>
                                <radialGradient id="paint7_radial_56871_3809" cx="0" cy="0" r="1" gradientTransform="matrix(-1.61367 10.9344 -24.7367 -3.47901 16.8328 6.44)" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.144283" stopColor="#FF8D13" />
                                    <stop offset="0.537266" stopColor="#FF7F29" stopOpacity="0" />
                                </radialGradient>
                                <radialGradient id="paint8_radial_56871_3809" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(3.33236 19.1667) rotate(45) scale(18.8562)">
                                    <stop stopColor="#F8193E" />
                                    <stop offset="0.939062" stopColor="#920616" />
                                </radialGradient>
                                <radialGradient id="paint9_radial_56871_3809" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(9.99904 27.1667) rotate(90) scale(9.33333 10.625)">
                                    <stop offset="0.575893" stopColor="#FFB055" stopOpacity="0" />
                                    <stop offset="0.973806" stopColor="#FFF2BE" />
                                </radialGradient>
                            </defs>
                        </svg>
                    </div>
                    <span className=" ">with</span>
                    <span className="nt font-bold flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <path d="M28.4519 6.10409C27.9695 4.46147 26.4623 3.33325 24.7503 3.33325H23.6239C21.7618 3.33325 20.1654 4.66335 19.8293 6.49492L17.9004 17.0059L18.3791 15.3682C18.8599 13.7231 20.3683 12.5925 22.0822 12.5925H28.627L31.3718 13.6618L34.0177 12.5925H33.2454C31.5334 12.5925 30.0262 11.4643 29.5438 9.82164L28.4519 6.10409Z" fill="url(#paint0_radial_56871_3823)" />
                            <path d="M11.9413 33.8801C12.4184 35.5306 13.9294 36.6668 15.6475 36.6668H18.0395C20.1317 36.6668 21.8425 34.9993 21.8963 32.9079L22.1567 22.7727L21.6118 24.6336C21.1304 26.2778 19.6224 27.4075 17.9093 27.4075H11.3099L8.95727 26.1312L6.41016 27.4075H7.16949C8.8876 27.4075 10.3987 28.5436 10.8758 30.1942L11.9413 33.8801Z" fill="url(#paint1_radial_56871_3823)" />
                            <path d="M24.5821 3.33325H11.216C7.39713 3.33325 5.10578 8.38042 3.57823 13.4275C1.76848 19.4071 -0.599625 27.4043 6.25146 27.4043H12.0229C13.7475 27.4043 15.2616 26.2639 15.7356 24.6056C16.739 21.0951 18.4976 14.9711 19.8788 10.3093C20.5808 7.9402 21.1655 5.90553 22.0628 4.63849C22.5659 3.92812 23.4044 3.33325 24.5821 3.33325Z" fill="url(#paint2_radial_56871_3823)" />
                            <path d="M24.5821 3.33325H11.216C7.39713 3.33325 5.10578 8.38042 3.57823 13.4275C1.76848 19.4071 -0.599625 27.4043 6.25146 27.4043H12.0229C13.7475 27.4043 15.2616 26.2639 15.7356 24.6056C16.739 21.0951 18.4976 14.9711 19.8788 10.3093C20.5808 7.9402 21.1655 5.90553 22.0628 4.63849C22.5659 3.92812 23.4044 3.33325 24.5821 3.33325Z" fill="url(#paint3_linear_56871_3823)" />
                            <path d="M15.4141 36.6667H28.7802C32.599 36.6667 34.8903 31.6187 36.4179 26.5707C38.2277 20.5901 40.5958 12.5916 33.7447 12.5916H27.9734C26.2487 12.5916 24.7346 13.7321 24.2607 15.3903C23.2572 18.9014 21.4986 25.0267 20.1173 29.6895C19.4154 32.059 18.8307 34.094 17.9333 35.3612C17.4302 36.0717 16.5918 36.6667 15.4141 36.6667Z" fill="url(#paint4_radial_56871_3823)" />
                            <path d="M15.4141 36.6667H28.7802C32.599 36.6667 34.8903 31.6187 36.4179 26.5707C38.2277 20.5901 40.5958 12.5916 33.7447 12.5916H27.9734C26.2487 12.5916 24.7346 13.7321 24.2607 15.3903C23.2572 18.9014 21.4986 25.0267 20.1173 29.6895C19.4154 32.059 18.8307 34.094 17.9333 35.3612C17.4302 36.0717 16.5918 36.6667 15.4141 36.6667Z" fill="url(#paint5_linear_56871_3823)" />
                            <defs>
                                <radialGradient id="paint0_radial_56871_3823" cx="0" cy="0" r="1" gradientTransform="matrix(-9.13367 -11.1577 -9.86139 9.35872 31.6708 17.0953)" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.0955758" stopColor="#00AEFF" />
                                    <stop offset="0.773185" stopColor="#2253CE" />
                                    <stop offset="1" stopColor="#0736C4" />
                                </radialGradient>
                                <radialGradient id="paint1_radial_56871_3823" cx="0" cy="0" r="1" gradientTransform="matrix(8.23356 10.4781 9.71956 -8.55239 9.26688 27.3477)" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#FFB657" />
                                    <stop offset="0.633728" stopColor="#FF5F3D" />
                                    <stop offset="0.923392" stopColor="#C02B3C" />
                                </radialGradient>
                                <radialGradient id="paint2_radial_56871_3823" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(10.8848 27.3958) rotate(-93.2496) scale(21.3625 119.988)">
                                    <stop offset="0.03" stopColor="#FFC800" />
                                    <stop offset="0.31" stopColor="#98BD42" />
                                    <stop offset="0.49" stopColor="#52B471" />
                                    <stop offset="0.843838" stopColor="#0D91E1" />
                                </radialGradient>
                                <linearGradient id="paint3_linear_56871_3823" x1="12.0827" y1="3.33325" x2="13.1241" y2="27.4043" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#3DCBFF" />
                                    <stop offset="0.246674" stopColor="#0588F7" stopOpacity="0" />
                                </linearGradient>
                                <radialGradient id="paint4_radial_56871_3823" cx="0" cy="0" r="1" gradientTransform="matrix(-10.5593 30.1964 -35.9374 -13.3272 34.4313 10.2344)" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.0661714" stopColor="#8C48FF" />
                                    <stop offset="0.5" stopColor="#F2598A" />
                                    <stop offset="0.895833" stopColor="#FFB152" />
                                </radialGradient>
                                <linearGradient id="paint5_linear_56871_3823" x1="35.4872" y1="11.1217" x2="35.4736" y2="17.6789" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.0581535" stopColor="#F8ADFA" />
                                    <stop offset="0.708063" stopColor="#A86EDD" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                        </svg>
                        Microsoft 365
                    </span>
                </div>

                <p className="mt-6 max-w-3xl mx-auto text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
AI built into Microsoft 365 Copilot helps you work faster and smarter. It automates tasks, improves teamwork, and makes it easier to create and manage documents, presentations, and company data.                </p>

                {/* CTA Buttons */}
                <div className="mt-4 lg:mt-8 flex flex-row justify-center items-center gap-4">
                    <button className="bg-[#0067b8] hover:scale-105 transition-all hover:bg-[#005da6] text-white font-medium px-4 py-2.5 rounded  transition-colors shadow-sm">
                        Get Started
                    </button>
                    <button className='bg-white hover:scale-105 transition-all hover:bg-slate-50 text-slate-700 font-medium px-4 py-2.5 rounded  border border-slate-300 transition-colors shadow-sm flex items-center justify-center gap-1' variant="outline">
                        Request Pricing <span>↗</span>
                    </button>
                </div>

                <div className=" mt-8 lg:mt-16 mb-8">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-slate-900 tracking-tight">
                        Simplify everyday workflows
                    </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col overflow-hidden"
                        >
                            <div className="w-full overflow-hidden">
                                <Image
                                    src={feature.image}
                                    alt={feature.title}
                                    width={400}
                                    height={300}
                                    className="w-full h-auto object-cover"
                                />
                            </div>

                            <div className="p-6 flex-1 flex flex-col justify-between">
                                <div>
                                    <h4 className="text-xl font-semibold  mb-2">
                                        {feature.title}
                                    </h4>
                                    <p className="text-base leading-relaxed font-normal wrap-break-word">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}