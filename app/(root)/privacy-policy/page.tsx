import React from "react";
import { getSiteSetting } from "@/lib/site-setting";

const PrivacyPolicyPage = async () => {
  const setting = await getSiteSetting();
  return (
    <div className="lg:mt-32  mt-26 mb-10 max-w-4xl mx-auto px-6  text-gray-700 leading-relaxed">
      <h1 className="text-3xl font-semibold text-primarymain text-center mb-6">
        Privacy Policy
      </h1>
      <p className="mb-8 text-center text-sm text-gray-500">
        Last updated: November 11, 2025
      </p>

      <section className="space-y-12">
        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            1. Introduction
          </h2>
          <p className="leading-[1.8] text-sm">
            At <strong className="text-secondarymain">NepalTech Innovations</strong>, your privacy is our top
            priority. This Privacy Policy outlines how we collect, use, and
            protect your personal information when you visit our website or use
            our services. By using our platform, you consent to the practices
            described in this policy.
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            2. Information We Collect
          </h2>
          <p className="leading-[1.8] text-sm">
            We may collect the following types of information:
          </p>
          <ul className="list-disc ml-6 mt-2 space-y-1 leading-[1.8] text-sm">
            <li>
              Personal information such as your name, email, and phone number.
            </li>
            <li>Business details if you register or partner with us.</li>
            <li>
              Technical data such as IP address, browser type, and device info.
            </li>
            <li>
              Usage data including pages visited, time spent, and interactions.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            3. How We Use Your Information
          </h2>
          <p className="leading-[1.8] text-sm">
            Your data helps us improve and personalize our services. We may use
            it to:
          </p>
          <ul className="list-disc ml-6 mt-2 space-y-1 leading-[1.8] text-sm">
            <li>Provide and maintain our website and services.</li>
            <li>Communicate with you regarding updates or support.</li>
            <li>Enhance user experience through analytics and feedback.</li>
            <li>Comply with legal and regulatory obligations.</li>
          </ul>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            4. Data Protection
          </h2>
          <p className="leading-[1.8] text-sm">
            We implement appropriate technical and organizational measures to
            secure your data against unauthorized access, alteration, or
            disclosure. However, please note that no method of transmission over
            the Internet is 100% secure.
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            5. Sharing of Information
          </h2>
          <p className="leading-[1.8] text-sm">
            We do not sell, rent, or trade your personal data. We may share
            information only with:
          </p>
          <ul className="list-disc ml-6 mt-2 space-y-1 leading-[1.8] text-sm">
            <li>Trusted service providers that assist in our operations.</li>
            <li>Legal authorities, if required by law or court order.</li>
          </ul>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">6. Cookies</h2>
          <p className="leading-[1.8] text-sm">
            Our website may use cookies to improve your browsing experience.
            Cookies help us understand usage patterns and customize content. You
            can disable cookies in your browser settings, but some features may
            not function properly as a result.
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            7. Your Rights
          </h2>
          <p className="leading-[1.8] text-sm">
            You have the right to access, correct, or delete your personal
            information. To make a request, please contact us at{" "}
            <a
              href={`mailto:${setting.contactEmail}`}
              className="text-secondarymain underline hover:text-secondarymain/80"
            >
              {setting.contactEmail}
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            8. Third-Party Links
          </h2>
          <p className="leading-[1.8] text-sm">
            Our website may contain links to third-party websites. We are not
            responsible for the privacy practices or content of those sites. We
            encourage you to read their privacy policies before providing any
            personal information.
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            9. Updates to This Policy
          </h2>
          <p className="leading-[1.8] text-sm">
            We may update this Privacy Policy from time to time to reflect
            changes in our practices or for legal reasons. Any updates will be
            posted on this page with a revised “Last Updated” date.
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            10. Contact Us
          </h2>
          <p className="leading-[1.8] text-sm">
            For any questions or concerns regarding this Privacy Policy, please
            contact us at:
          </p>
          <p className="mt-2">
            📧{" "}
            <a
              href={`mailto:${setting.contactEmail}`}
              className="text-secondarymain underline"
            >
              {setting.contactEmail}
            </a>
            <br />
            📍 Kathmandu, Nepal
          </p>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicyPage;
