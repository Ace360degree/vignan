import React from 'react';
import CommonHero from '../components/CommonHero';

export const metadata = {
    title: "Terms & Conditions - Vignan Electronics",
    description: "Website Terms of Use and Conditions for Vignan Electronics.",
};

const TermsAndConditions = () => {
    const sections = [
        {
            title: "1. Use of the Website",
            content: (
                <>
                    <p className="mb-4">You agree to use the Site only for lawful purposes and in a way that does not:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Violate any applicable laws</li>
                        <li>Harm, disrupt, or interfere with the website</li>
                        <li>Infringe on intellectual property rights</li>
                    </ul>
                </>
            ),
        },
        {
            title: "2. Intellectual Property",
            content: (
                <p>All content on this Site—including text, product descriptions, images, graphics, logos, and documents—is the intellectual property of Vignan Electronics. You may not copy, modify, distribute, or reproduce any content without written permission.</p>
            ),
        },
        {
            title: "3. Accuracy of Information",
            content: (
                <>
                    <p className="mb-4">While we strive to provide accurate information, product specifications, technical documents, and content may change without notice.</p>
                    <p>We do not guarantee that all information is fully accurate, complete, or up to date.</p>
                </>
            ),
        },
        {
            title: "4. Third-Party Links",
            content: (
                <p>External links are provided for user convenience. Vignan Electronics is not responsible for the content or security of third-party websites.</p>
            ),
        },
        {
            title: "5. Limitation of Liability",
            content: (
                <>
                    <p className="mb-4">Vignan Electronics is not liable for:</p>
                    <ul className="list-disc pl-5 space-y-2 mb-4">
                        <li>Any indirect, incidental, or consequential damages</li>
                        <li>Loss of data or business interruption</li>
                        <li>Errors, inaccuracies, or delays in website information</li>
                    </ul>
                    <p>Use of the website is at your own risk.</p>
                </>
            ),
        },
        {
            title: "6. User Submissions",
            content: (
                <>
                    <p className="mb-4">Any enquiry, feedback, or message submitted through forms may be used to respond to you or improve our services.</p>
                    <p>You agree not to upload harmful, abusive, or unlawful content.</p>
                </>
            ),
        },
        {
            title: "7. Updates to Terms",
            content: (
                <p>We may revise these Terms &amp; Conditions at any time. Continued use of the Site constitutes acceptance of revised terms.</p>
            ),
        },
        {
            title: "8. Governing Law",
            content: (
                <p>These terms are governed by the laws of India. Any disputes shall be resolved in Mumbai jurisdiction.</p>
            ),
        }
    ];

    return (
        <main className="w-full min-h-screen bg-[#021B3A] font-outfit">
            <CommonHero
                badge="IMAGINE. INSPIRE. AUTOMATE."
                title="Terms & Conditions"
                description={[
                    "(Website Terms of Use)",
                    "Welcome to Vignan Electronics! These terms and conditions outline the rules and regulations for the use of Vignan Electronics's Website. By accessing this website we assume you accept these terms and conditions."
                ]}
                primaryBtn={{ text: "CONTACT US", link: "#contact" }}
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

export default TermsAndConditions;
