function MenuBanner({ title, des, children }) {
	return (
		<div className="flex gap-4">
			<div className="left flex flex-col gap-3">
				<div className="featured flex gap-3 items-center">
					<div className="icon">
						<img
							className="h-10"
							src="https://cdn-icons-png.flaticon.com/512/6463/6463795.png"
							alt=""
						/>
					</div>
					<span className="text-[#8B8B8B] text-2xl font-bold">Featured</span>
				</div>
				<hr />
				<span className="title text-2xl py-3 font-light">{title}</span>
				<span className="des text-sm">{des}</span>
			</div>
			<div className="right">
				<div className="logo">{children}</div>
			</div>
		</div>
	);
}

export default MenuBanner;
