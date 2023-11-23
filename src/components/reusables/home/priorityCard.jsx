import { poppinsfont } from "@/components/font/poppins";

function PriorityCard(props) {
	return (
		<div class="flex flex-col items-center gap-3">
			<div class="icon">{props?.children}</div>
			<span class="text-xl capitalize font-extrabold">{props?.title}</span>
			<span class={"w-[70%] lg:w-[90%] text-center text-sm " + poppinsfont}>{props?.des}</span>
		</div>
	);
}

export default PriorityCard;
