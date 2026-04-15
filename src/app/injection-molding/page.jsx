import React from 'react'
import InjectionMoldingHero from '../components/InjectionMoldingHero'
import MachineVariantsSection from '../components/MachineVariantsSection'
import VisionCards from '../components/VisionCards'
import InjectionMoldingSection from '../components/InjectionMoldingSection'
import InjectionSmartControlSection from '../components/InjectionSmartControlSection'
import AdvancedFeaturesSection from '../components/AdvancedFeaturesSection'
import GlobalModelComparison from '../components/GlobalModelComparison'
import VideoShowcase from '../components/VideoShowcase'
import IndustriesSection from '../components/IndustriesSection'
import ProductAssistanceForm from '../components/ProductAssistanceForm'

const page = () => {
    return (
        <div className='font-outfit'>
            <InjectionMoldingHero />
            <MachineVariantsSection />
            <VisionCards />
            <InjectionMoldingSection />
            <InjectionSmartControlSection />
            <AdvancedFeaturesSection />
            <GlobalModelComparison />
            <IndustriesSection />
            {/* <VideoShowcase /> */}
            <ProductAssistanceForm
                badge="GET IN TOUCH"
                title={<>Request a <span className="text-cyan-300">Quote</span></>}
                subtitle="Tell us about your requirements and our team will get back to you with a tailored solution."
            />
        </div>
    )
}

export default page
