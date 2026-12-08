import React from "react";
import { getSiteSetting } from "@/lib/site-setting";

const TermsAndServicesPage = async () => {
  const setting = await getSiteSetting();
  return (
    <div className="lg:mt-32  mt-26 mb-10 max-w-4xl mx-auto px-6  text-gray-700 leading-relaxed">
      <h1 className="lg:text-3xl text-center sm:text-2xl text-xl font-semibold text-primarymain mb-6">
        Terms & Services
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
            Welcome to{" "}
            <strong className="text-secondarymain">
              NepalTech Innovations
            </strong>
            . By accessing or using our website, products, or services, you
            agree to comply with and be bound by the following Terms and
            Services. Please read them carefully before using our platform. If
            you do not agree with these terms, you should not continue to use
            our services.
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            2. Use of Our Services
          </h2>
          <p className="leading-[1.8] text-sm">
            You agree to use our services only for lawful purposes and in a way
            that does not infringe on the rights of others or restrict or
            inhibit their use and enjoyment of the platform. Any unauthorized
            use or attempt to gain access to restricted areas of the system is
            strictly prohibited.
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            3. Intellectual Property Rights
          </h2>
          <p className="leading-[1.8] text-sm">
            All content, designs, graphics, logos, and software on this website
            are the intellectual property of NepalTech Innovations unless
            otherwise stated. You may not copy, reproduce, or distribute any
            material from our site without prior written consent.
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            4. Limitation of Liability
          </h2>
          <p className="leading-[1.8] text-sm">
            NepalTech Innovations shall not be held liable for any indirect,
            incidental, or consequential damages arising from your use of our
            services. We strive to keep our platform secure and reliable but
            cannot guarantee it will always be error-free or uninterrupted.
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            5. Privacy & Data Protection
          </h2>
          <p className="leading-[1.8] text-sm">
            We respect your privacy and are committed to protecting your
            personal information. Please refer to our{" "}
            <a
              href="/privacy-policy"
              className="text-secondarymain underline hover:text-secondarymain/80"
            >
              Privacy Policy
            </a>{" "}
            for detailed information on how we collect, use, and safeguard your
            data.
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-4">
            6. Changes to Terms
          </h2>
          <p className="leading-[1.8] text-sm">
            NepalTech Innovations reserves the right to modify or update these
            Terms and Services at any time without prior notice. Any changes
            will be posted on this page with an updated revision date. Continued
            use of our services after changes means you accept the updated
            terms.
          </p>
        </div>

        <div>
          <h2 className="md:text-xl text-lg font-semibold mb-2">
            7. Contact Us
          </h2>
          <p className="leading-[1.8] text-sm">
            If you have any questions or concerns about these Terms and
            Services, please contact us at:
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

export default TermsAndServicesPage;
