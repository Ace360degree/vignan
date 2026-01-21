import React from 'react'
import CommonHero from '../components/CommonHero'
import ContactForm from '../components/ContactForm'
import OurLocations from '../components/OurLocations'
import ContactDirectConversation from '../components/ContactDirectConversation'

const page = () => {
  return (
    <div className='font-outfit'>
      <CommonHero
        backgroundImage="/images/contact/bg.png"
        badge="CONTACT"
        title={<>We're Here to Help You <span className="text-[#8ed3e3]">Move Forward</span></>}
        description="At Vignan Electronics, Every Enquiry Matters. Whether You Need Product Guidance, Technical Assistance, Partnership Discussions, Or A Custom Automation Solution, Our Team Is Always Ready To Support You."
        primaryBtn={{
          text: "REACH OUR LOCATION",
          link: "#locations"
        }}
        secondaryBtn={{
          text: "GET IN TOUCH",
          link: "#contact-form"
        }}
      />
      <ContactForm />
      <OurLocations />
      <ContactDirectConversation />
    </div>
  )
}

export default page
