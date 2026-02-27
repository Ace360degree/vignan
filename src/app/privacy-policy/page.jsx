import React from 'react';
import CommonHero from '../components/CommonHero';

export const metadata = {
    title: "Privacy Policy - Vignan Electronics",
    description: "Privacy Policy for Vignan Electronics.",
};

const PrivacyPolicy = () => {
    const sections = [
        {
            title: "1. Information We Collect",
            content: (
                <>
                    <p className="mb-4">We collect the following personal and non-personal information:</p>
                    <p className="font-semibold mb-2">A) PERSONAL INFORMATION</p>
                    <p className="mb-2">When you interact with our website, you may provide us with:</p>
                    <ul className="list-disc pl-5 space-y-1 mb-4">
                        <li>Name</li>
                        <li>Email address</li>
                        <li>Phone number</li>
                        <li>Company name</li>
                        <li>Location</li>
                        <li>Job title</li>
                        <li>Query or message details</li>
                    </ul>
                    <p className="font-semibold mb-2">B) TECHNICAL &amp; ANALYTICS DATA</p>
                    <p className="mb-2">We use cookies to secure and analyze your interaction with the website:</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>IP address</li>
                        <li>Browser type</li>
                        <li>Device information</li>
                        <li>Pages visited and time spent</li>
                        <li>Cookies and tracking technologies</li>
                    </ul>
                </>
            ),
        },
        {
            title: "2. How We Use Your Information",
            content: (
                <>
                    <p className="mb-4">We use the collected data to:</p>
                    <ul className="list-disc pl-5 space-y-2 mb-4">
                        <li>Respond to inquiries, sales requests, and customer support</li>
                        <li>Process demo requests or service-related queries</li>
                        <li>Improve our website, products, and user experience</li>
                        <li>Send technical updates, product information, or newsletters (you can opt out at any time)</li>
                        <li>Monitor site metrics and analytics</li>
                    </ul>
                    <p>We do not sell, rent, or trade your personal data to third parties.</p>
                </>
            ),
        },
        {
            title: "3. Sharing of Information",
            content: (
                <>
                    <p className="mb-4">We may share information only with:</p>
                    <ul className="list-disc pl-5 space-y-2 mb-4">
                        <li>Trusted third-party service providers (hosting, email providers)</li>
                        <li>Legal authorities, when required by law</li>
                    </ul>
                    <p>We ensure any third-party providers adhere to strict privacy practices.</p>
                </>
            ),
        },
        {
            title: "4. Cookies",
            content: (
                <p>Our website uses cookies and similar technologies to enhance your browsing experience. You may disable cookies in your browser settings, but some features may not work properly without them.</p>
            ),
        },
        {
            title: "5. Data Security",
            content: (
                <p>We implement reasonable security measures to protect your data from unauthorized access, alteration, disclosure, or destruction. However, no data transmission over the Internet is 100% secure.</p>
            ),
        },
        {
            title: "6. Your Rights",
            content: (
                <>
                    <p className="mb-4">You have the right to:</p>
                    <ul className="list-disc pl-5 space-y-2 mb-4">
                        <li>Access the personal data we hold about you</li>
                        <li>Request updates or corrections to your data</li>
                        <li>Withdraw consent for marketing communications</li>
                        <li>Request deletion of your data (where applicable)</li>
                    </ul>
                    <p>To exercise these rights, contact us at info@vignanelectronics.com.</p>
                </>
            ),
        },
        {
            title: "7. External Links",
            content: (
                <p>Our website may contain links to third-party sites. We are not responsible for the privacy practices of those third-party sites.</p>
            ),
        },
        {
            title: "8. Updates to This Policy",
            content: (
                <p>We may update this Privacy Policy periodically. Continued use of our website implies acceptance of the latest version.</p>
            ),
        }
    ];

    return (
        <main className="w-full min-h-screen bg-[#021B3A] font-outfit">
            <CommonHero
                badge="PRIVACY POLICY"
                title="Privacy Policy"
                description={[
                    "(Privacy Policy)",
                    "At Vignan Electronics, your privacy is our priority. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website www.vignanelectronics.com."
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

                {/* Contact for Privacy Concerns Section */}
                <div className={`w-full py-16 px-6 md:px-16 lg:px-32 flex justify-center ${sections.length % 2 === 0 ? 'bg-[#0A1122]' : 'bg-[#070D1A]'}`}>
                    <div className="max-w-4xl w-full text-left">
                        <h2 className="text-2xl md:text-3xl font-semibold mb-6">Contact for Privacy Concerns</h2>
                        <div className="text-gray-300 text-base md:text-lg leading-relaxed">
                            <p className="mb-2">If you have any questions, contact us at:</p>
                            <p>Email: <a href="mailto:info@vignanelectronics.com" className="text-blue-400 hover:underline">info@vignanelectronics.com</a></p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default PrivacyPolicy;
