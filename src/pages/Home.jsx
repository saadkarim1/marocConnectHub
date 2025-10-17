import React from "react";
import HeroSection from "../components/home/HeroSection";
import StartUps from "../components/home/StartUps";
import Events from "../components/home/Events";
import FormAddingStartup from "../components/home/FormAddingStartup";
import TrandingDomaine from "../components/home/TrandingDomaine";
import SectionTitle from "../components/SectionTitle";
import StartUpOfTheMonth from "../components/home/StartUpOfTheMonth";
const Home = () => {
	return (
		<div>
			<HeroSection />
			<TrandingDomaine />
			<SectionTitle title={"Latest startUps"} />
			<StartUps />
			<SectionTitle title={"Events"} />
			<Events />
			<SectionTitle title={"StartUp of the month"} />
			<StartUpOfTheMonth />
			<SectionTitle title={"Create your StartUp"} />
			<FormAddingStartup />
		</div>
	);
};

export default Home;
