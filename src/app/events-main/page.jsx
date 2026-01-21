import CommonHero from "../components/CommonHero";
import EventsPresence from "../components/EventsPresence";
import EventHighlights from "../components/EventHighlights";
import UpcomingExhibitions from "../components/UpcomingExhibitions";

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
        </main>
    );
}
