import React from 'react'
import ReuseableHero from '../components/ReuseableHero'
import ContactForm from '../components/ContactForm'
import OurLocations from '../components/OurLocations'


const page = () => {
  return (
    <div className='font-outfit'>
        <ReuseableHero 
        image="contact-hero.png"
        title="We’re Here to Help"
        description="Whether you have a question about our products, need technical support, or want to explore how Vignan can support your motion control needs, our team is ready to assist you."
        buttonText="Contact Us Today!"/>
        <ContactForm/>
        <OurLocations/>
    </div>
  )
}

export default page
