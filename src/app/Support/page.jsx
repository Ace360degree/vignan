import CommonHero from '../components/CommonHero';
import SupportQuickAccess from '../components/SupportQuickAccess';
import SupportVideoGrid from '../components/SupportVideoGrid';
import SupportFeatures from '../components/SupportFeatures';
import SupportAssistance from '../components/SupportAssistance';

const SupportPage = () => {
    return (
        <div className="font-outfit">
            <CommonHero
                backgroundImage="/images/support/bg.png"
                badge="TECHNICAL SUPPORT HUB"
                title={<>Support <span className="text-[#8ed3e3]">&</span> Resources</>}
                description="All The Technical Guidance You Need To Install, Operate, Update, And Troubleshoot Your Vignan Controllers — In A Single, Integrated Support Hub."
                primaryBtn={{
                    text: "OPEN DOWNLOAD CENTER",
                    link: "/Support/downloads"
                }}
                secondaryBtn={{
                    text: "REQUEST SUPPORT",
                    link: "/contact#contact-form"
                }}
            />

            <SupportQuickAccess />
            <SupportVideoGrid />
            <SupportFeatures />
            <SupportAssistance />

            {/* Additional support sections can be added here */}
        </div>
    );
};

export default SupportPage;
