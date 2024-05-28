import React from "react";

function Showcase(props) {
	return (
		<div class="border-[1px] rounded-[4px] flex flex-col gap-[2px] items-center px-8 py-2 hover:scale-[105%] transition-all duration-500">
			<div class="domain font-extrabold text-xl">{props.name}</div>
			<div class="old-price text-xs line-through hidden md:block">Rs. {props.oldPrice}</div>
			<div class="new-price font-bold text-sm whitespace-nowrap">Rs. {props.price}</div>
		</div>
	);
}

export default Showcase;
