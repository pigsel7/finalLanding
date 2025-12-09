import './App.css'
import {HeroSection} from "./components/heroSection";
import {FinalCtaSection} from "./components/finalCtaSection";
import {HowItWorksSection} from "./components/howItWorksSection";
import {SocialProofSection} from "./components/socialProofSection";
import {AudienceSection} from "./components/audienceSection";
import {FeaturesSection} from "./components/featuresSection";
import {ValueSection} from "./components/valueSection";
import {VideoSection} from "./components/videoSection";
import {InfographicSection} from "./components/infographicSection";

function App() {
    return (
        <>
            <HeroSection/>
            <ValueSection/>
            <VideoSection/>
            <FeaturesSection/>
            <InfographicSection/>
            <AudienceSection/>
            <SocialProofSection/>
            <HowItWorksSection/>
            <FinalCtaSection/>
        </>
    )
}

export default App
