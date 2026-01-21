import React from "react";
import CommonHero from "../components/CommonHero";
import CareersWelcome from "../components/CareersWelcome";
import CareersCulture from "../components/CareersCulture";
import CareersOpenPositions from "../components/CareersOpenPositions";
import CareersForm from "../components/CareersForm";

export const metadata = {
    title: "Careers - Vignan Electronics",
    description: "Join Vignan Electronics and shape the future of motion control technology.",
};

export default function CareersPage() {
    return (
        <main className="bg-[#02101c]">
            <CommonHero
                backgroundImage="/images/careers/bg.png"
                badge="CAREERS"
                title={
                    <>
                        Careers at Vignan <span className="text-[#8ed3e3]">Electronics</span>
                    </>
                }
                description={[
                    "Imagine. Inspire. Automate Your Future.",
                    "At Vignan Electronics, We Believe That Innovation Is Powered By People. From Embedded Engineering To Industrial Automation, Every Solution We Build Starts With Talented Minds Who Push Boundaries, Solve Meaningful Challenges, And Shape The Future Of Motion Control Technology.",
                ]}
                primaryBtn={{
                    text: "VIEW OPEN POSITIONS",
                    link: "#open-positions",
                }}
                secondaryBtn={{
                    text: "CONNECT WITH US",
                    link: "#contact",
                }}
                showStats={false}
            />
            <CareersWelcome />
            <CareersCulture />
            <CareersOpenPositions />
            <CareersForm />
        </main>
    );
}
