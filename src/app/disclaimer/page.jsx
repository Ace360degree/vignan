import React from 'react';
import CommonHero from '../components/CommonHero';

export const metadata = {
    title: "Disclaimer - Vignan Electronics",
    description: "Website and Product Disclaimer for Vignan Electronics.",
};

const Disclaimer = () => {
    const sections = [
        {
            title: "1. No Warranty",
            content: (
                <>
                    <p className="mb-4">Vignan Electronics makes no representations or warranties regarding:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Accuracy, reliability, or completeness of website content</li>
                        <li>Performance of products under specific customer applications</li>
                        <li>Suitability of technical data for end-user implementation</li>
                    </ul>
                    <p className="mt-4">All products should be used in accordance with professional guidance and applicable industry standards.</p>
                </>
            ),
        },
        {
            title: "2. Technical Documents",
            content: (
                <p>Manuals, wiring diagrams, datasheets, and downloadable files are provided &quot;as available&quot; and may change due to product updates or improvements.</p>
            ),
        },
        {
            title: "3. External Links",
            content: (
                <p>We are not responsible for the content, availability, or security of any linked third-party sites.</p>
            ),
        },
        {
            title: "4. Limitation of Liability",
            content: (
                <>
                    <p className="mb-4">Vignan Electronics is not liable for any damages arising from:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Use or inability to use the website</li>
                        <li>Reliance on website materials</li>
                        <li>Improper installation or misuse of products</li>
                        <li>Downloaded documents or technical resources</li>
                    </ul>
                </>
            ),
        },
        {
            title: "5. Professional Guidance",
            content: (
                <>
                    <p className="mb-4">Automation systems, HMIs, drives, and control rooms must be installed and configured by trained professionals.</p>
                    <p>Users must follow safety standards, machine guidelines, and local regulations.</p>
                </>
            ),
        },
        {
            title: "6. No Contractual Obligation",
            content: (
                <p>Viewing this website or downloading documents does not create any contractual or service relationship unless confirmed in writing.</p>
            ),
        }
    ];

    return (
        <main className="w-full min-h-screen bg-[#021B3A] font-outfit">
            <CommonHero
                badge="IMPORTANT"
                title="Disclaimer"
                description={[
                    "(Website & Product Disclaimer)",
                    "The information on this website is for general information purposes only."
                ]}
                primaryBtn={{ text: "CONTACT US", link: "/contact" }}
                backgroundImage="/images/contact-hero.png"
            />

            <section className="w-full text-white">
                {sections.map((section, index) => (
                    <div
                        key={index}
                        className={`w-full py-16 px-6 md:px-16 lg:px-32 flex justify-center ${index % 2 === 0 ? 'bg-[#0A1122]' : 'bg-[#070D1A]'}`}
                    >
                        <div className="max-w-4xl w-full text-left">
                            <h2 className="text-2xl md:text-3xl font-semibold mb-6">{section.title}</h2>
                            <div className="text-gray-300 text-base md:text-lg leading-relaxed">
                                {section.content}
                            </div>
                        </div>
                    </div>
                ))}
            </section>
        </main>
    );
};

export default Disclaimer;
