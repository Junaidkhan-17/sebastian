import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import EngineeringHeroSection from "../components/EngineeringPage/EngineeringHeroSection";
import EngineeringDisciplinesSection from "../components/EngineeringPage/EngineeringDisciplinesSection";
import StudyIndiaAbroadSection from "../components/EngineeringPage/StudyIndiaAbroadSection";
import EngineeringAdmissionSupport from "../components/EngineeringPage/EngineeringAdmissionSupport";
import EnggFeatures from "../components/EngineeringPage/EnggFeatures";
import SignupSection from "../components/EngineeringPage/SignupSection";
import ProFeaturesRow from "../components/EngineeringPage/ProFeaturesRow";
import WhyChooseSection from "../components/EngineeringPage/WhyChooseSection";
import EngSupportFAQ from "../components/EngineeringPage/EngSupportFAQ";
import EngAppDownload from "../components/EngineeringPage/EngAppDownload";

function EngineeringPage() {
  return (
    <>
    <EngineeringHeroSection />
    <EngineeringDisciplinesSection />
    <StudyIndiaAbroadSection />
    <EngineeringAdmissionSupport />
    <EnggFeatures />
    <SignupSection />
    <ProFeaturesRow />
    <WhyChooseSection />
    <EngSupportFAQ />
    <EngAppDownload />
    </>
  );
}

export default EngineeringPage;
