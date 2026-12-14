import HeroSection from "../components/HomePage/HeroSection";
//import ExploreSection from "../components/HomePage/ExploreSection";
import ExploreFutureSection from "../components/HomePage/ExploreFutureSection";
import GuidanceSection from "../components/HomePage/GuidanceSection";
import CoreValue from "../components/HomePage/CoreValue";
import EducationProgramsSection from "../components/HomePage/EducationProgramsSection";
import Destination from "../components/HomePage/Destination";
import ConsultationSection from "../components/HomePage/ConsultationSection";

function HomePage() {
  return (
    <>
    <HeroSection />
    {/*<ExploreSection /> */}
    <ExploreFutureSection />
    <GuidanceSection />
    <EducationProgramsSection />
    <CoreValue />
    <ConsultationSection />
    <Destination />
    </>
  );
}

export default HomePage;
