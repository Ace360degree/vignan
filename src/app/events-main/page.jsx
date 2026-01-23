import CommonHero from "../components/CommonHero";
import EventsPresence from "../components/EventsPresence";
import EventHighlights from "../components/EventHighlights";
import UpcomingExhibitions from "../components/UpcomingExhibitions";
import ProductAssistanceForm from "../components/ProductAssistanceForm";

export default function EventsMainPage() {
    return (
        <main className="bg-[#02101c] min-h-screen">
            <CommonHero
                backgroundImage="/images/events-main/image.png"
                badge="EVENTS & EXHIBITIONS"
                title="Showcasing Vignan at Global Industry Events"
                description={[
                    "At Vignan Electronics, We Actively Participate In Leading National And International Trade Fairs, Automation Expos, And Industry Conferences. Each Event Gives Us The Opportunity To Demonstrate Our Advanced Motion Control Technologies And Showcase How Vignan Is Shaping The Future Of Precision Automation."
                ]}
                primaryBtn={{
                    text: "EXPLORE EXPO GALLERY",
                    link: "#gallery"
                }}
                secondaryBtn={{
                    text: "CONNECT WITH US",
                    link: "/contact"
                }}
            />
            <EventsPresence />
            <EventHighlights />
            <UpcomingExhibitions />
            <ProductAssistanceForm
                badge="CONNECT WITH US"
                title={<>Want to See Vignan Technologies <span className="text-[#8ed3e3]">Live in Action?</span></>}
                subtitle="Meet us at our next exhibition or schedule a personalized demo with our technical team."
                formTitle="LIVE DEMOS • EXHIBITIONS • EVENT MEETINGS • ON-SITE DISCUSSIONS"
                mainBtnText="Submit Your Enquiry"
                selectPlaceholder="Interested In"
                selectOptions={[
                    "Injection Molding Solutions",
                    "Retrofit Solutions",
                    "Electronic Driver Cards",
                    "Servo Systems",
                    "Custom Automation",
                    "Technical Support"
                ]}
            />
        </main>
    );
}
