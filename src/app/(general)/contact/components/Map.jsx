import React from "react";

function Map() {
	return (
		<section class="container px-4 lg:px-16 py-20">
			<div class="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
				<div>
					<p class="tracking-widest font-light text-xl my-5">
						WHERE TO FIND US
					</p>
					<p class="md:text-left text-[#242424] font-black text-4xl md:text-6xl font-['source_serif_pro'] leading-[42px] md:leading-[72px] my-3 tracking-wider">
						Nest Nepal <br /> Headquarters
					</p>
					<p class="md:text-xl leading-[27px] md:leading-[36px] text-[#1d2a3b] font-light mt-5">
						Nest Nepal Business Solutions Pvt. Ltd. <br />
						VAT No. 609828128 <br />
						Kageshwori, Manohora-9, Gothatar <br />
						support@nestnepal.com <br />
					</p>
				</div>
				<div>
					<span id="map">
						<img
							src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/95a295c7-0541-4deb-10a8-c5ea34bf7800/public"
							alt="our location"
						/>
					</span>
				</div>
			</div>
		</section>
	);
}

export default Map;
