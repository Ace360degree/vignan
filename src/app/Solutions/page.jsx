import React from 'react'
import ReuseableHero from '../components/ReuseableHero'
import CompanyOverview from '../components/CompanyOverview'
import CapabilitiesSection from '../components/Capabilities'

const page = () => {
  return (
    <div className='font-outfit'>
      <ReuseableHero 
      image="solutions.png"
      title="Solutions"
      description="At Vignan Electronics, we are committed to supporting industries with advanced automation and control solutions designed to enhance operational efficiency, reliability, and productivity."
      buttonText="Explore products"/>
      <CompanyOverview/>
      <CapabilitiesSection/>
    </div>
  )
}

export default page
