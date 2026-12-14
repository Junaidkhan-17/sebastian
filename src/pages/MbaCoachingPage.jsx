import MbaCoachingHero from "../components/MbaCoachingPage/MbaCoachingHero";
//import MBACoachingHeronew from "../components/MbaCoachingPage/MBACoachingHeronew";
import MBASemesterSection from "../components/MbaCoachingPage/MBASemesterSection";
import MBALearningSection from "../components/MbaCoachingPage/MBALearningSection";
import MbaFeaturesSection from "../components/MbaCoachingPage/MbaFeaturesSection";
import MbaJourneySection from "../components/MbaCoachingPage/MbaJourneySection";
//import MbaSyllabus from "../components/MbaCoachingPage/MbaSyllabus";
import AppDownloadSection from "../components/PgdmPage/AppDownloadSection";

function MbaCoachingPage() {
  return (
    <>
    <MbaCoachingHero /> 
    {/*<MBACoachingHeronew />*/}
    <MBASemesterSection />
    <MBALearningSection />
    <MbaFeaturesSection />
    <MbaJourneySection />
    {/*<MbaSyllabus />*/}
    <AppDownloadSection />
    </>
  );
}

export default MbaCoachingPage;
