import Link from 'next/link'
import React from 'react'

function Card(props) {
    return (
        <div
            class="border-2 w-fit px-5 py-5 rounded-xl hover:scale-[103%] hover:shadow-lg transition-all ease-in-out duration-1000 text-[#242424] flex flex-col justify-between"
        >
            <div class="flex justify-between items-center">
                <h3 class="text-2xl font-bold">{props.title}</h3>
                <div class="link-icon">
                    <img class="h-12" src="/images/hosting/HostingIcon.svg" alt="" />
                </div>
            </div>
            <div class="my-3 text-sm">
                <span class="font-semibold">Plan Started at Rs. {props.startPrice}</span>
            </div>
            <div class="w-[80%] leading-none">
                <span class="text-xs">
                    {props.des}
                </span>
            </div>
            <Link href={props.link}>
                <div
                    class="flex border-2 justify-between hover:w-[85%] hover:border-[#838181] transition-all ease-in-out duration-500 mt-5 px-5 py-3 items-center w-[80%]"
                >
                    <span> Get Shared</span>
                    <div class="go-icon">
                        <img src="/images/hosting/RightChevron.svg" alt="" />
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default Card