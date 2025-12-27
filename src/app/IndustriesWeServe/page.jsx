import React from 'react'
import ReuseableHero from "../components/ReuseableHero"
import CompanyOverview from '../components/CompanyOverview'
import IndustriesSwiper from '../components/IndustriesSwiper'

const page = () => {
  return (
    <div className='font-outfit'>
      <ReuseableHero 
      image="IndustryWeServe.png"
      title="Industries We Serve"
      description="At Vignan Electronics, we design and manufacture high-performance HMIs and motion control solutions engineered for reliability, precision, and ease of use across motion-intensive industries."
      buttonText="explore products"/>
      <CompanyOverview/>
      <IndustriesSwiper/>
    </div>
  )
}

export default page
