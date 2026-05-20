import { ArrowLeft, ArrowRight } from "lucide-react";
import React from "react";

const PlansNavButton = ({ scrollNext, scrollPrev }) => {
    return (
        <div className="">
            <button
                onClick={scrollPrev}
                className="p-2 rounded-full border bg-white border-gray-300 hover:bg-gray-100 transition absolute top-1/2 z-[3] left-1 lg:hidden"
            >
                <ArrowLeft size={18} />
            </button>

            <button
                onClick={scrollNext}
                className="p-2 rounded-full border bg-white border-gray-300 hover:bg-gray-100 transition absolute top-1/2 z-[3] right-1 lg:hidden"
            >
                <ArrowRight size={18} />
            </button>
        </div>
    );
};

export default PlansNavButton;