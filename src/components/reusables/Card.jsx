
function Card(props) {
	return (
		<div class="morphism px-9 py-8 flex flex-col gap-3 items-center">
			<div class="logo bg-[#3166C2] w-fit rounded-full p-2">
				{props?.Children}
			</div>
			<div class="title text-lg font-bold">{props?.name}</div>
			<div class="des text-xs text-light text-center font-[300]">
				{props?.des}
			</div>
		</div>
	);
}

export default Card;
