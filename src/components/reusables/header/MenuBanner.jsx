function MenuBanner({ title, des, children }) {
	return (
		<div class="flex gap-4">
			<div class="left flex flex-col gap-3">
				<div class="featured flex gap-3 items-center">
					<div class="icon">
						<img
							class="h-10"
							src="https://cdn-icons-png.flaticon.com/512/6463/6463795.png"
							alt=""
						/>
					</div>
					<span class="text-[#8B8B8B] text-2xl font-bold">Featured</span>
				</div>
				<hr />
				<span class="title text-2xl py-3 font-light">{title}</span>
				<span class="des text-sm">{des}</span>
			</div>
			<div class="right">
				<div class="logo">{children}</div>
			</div>
		</div>
	);
}

export default MenuBanner;
