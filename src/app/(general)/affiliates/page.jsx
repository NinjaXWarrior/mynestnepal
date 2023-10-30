import React from "react";
import Hero from "./components/Hero";
import WhyIsItBest from "./components/WhyIsItBest";
import PaidToAfiliates from "./components/PaidToAfiliates";
import HowWorks from "./components/HowWorks";
import WeTakeCare from "./components/WeTakeCare";
import ItConverts from "./components/ItConverts";
import FreeTemplates from "./components/FreeTemplates";
import NoLimits from "./components/NoLimits";
import WeNeverCompromise from "./components/WeNeverCompromise";
import FAQS from "./components/FAQS";

function page() {
	return (
		<>
			<Hero />
			<WhyIsItBest />
			<PaidToAfiliates />
			<HowWorks />
			<WeTakeCare />
			<ItConverts />
			<FreeTemplates />
			<NoLimits />
			<WeNeverCompromise />
			<FAQS />
		</>
	);
}

export default page;
