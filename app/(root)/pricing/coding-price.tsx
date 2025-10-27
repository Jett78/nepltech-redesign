import { Icon } from "@iconify/react";
import React from "react";
const CodingPricing = () => {
  return (
    <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-10 mt-12">
      {plans.map((plan, index) => (
        <div
          key={index}
          className="p-6 rounded-md border border-primarymain/20 bg-white shadow-sm"
        >
          <div className="flex flex-col items-center justify-center space-y-2">
            <h2 className="  font-bold text-2xl">{plan.title}</h2>
            <p className="text-4xl font-bold  ">{plan.subtitle}</p>
            <p className="font-medium text-lighttext">{plan.description}</p>
          </div>
          <ul className="mt-10 space-y-4">
            {plan.features.map((feature, index) => (
              <li key={index} className="  text-base flex items-center gap-2">
                <span className="p-1 bg-green-500 text-white rounded-full">
                  {" "}
                  <Icon icon="hugeicons:tick-01" width="14" height="14" />{" "}
                </span>
                <p className="font-medium tracking-wide text-sm">{feature}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default CodingPricing;

const plans = [
  {
    title: "Basic plan",
    subtitle: "40,000",
    description: "Best for Personal Use.",
    features: [
      "Access to all basic features",
      "Basic reporting and analytics",
      "Up to 10 individual users",
      "20 GB individual data storage",
      "Basic chat and email support",
      "Customizable dashboard layout",
      "Access to community forums",
      "Monthly performance summary reports",
      "Secure cloud backup",
      "Integration with Google Workspace",
      "Single device access",
      "Email notifications and alerts",
      "SSL encryption for data protection",
    ],
  },
  {
    title: "Enterprise plan",
    subtitle: "120,000",
    description: "Best for Large Business.",
    features: [
      "Advanced custom fields and data mapping",
      "Audit log and complete data history",
      "Unlimited individual users",
      "Unlimited data storage",
      "Personalized + priority service",
      "Dedicated success manager",
      "Enterprise-grade security and compliance",
      "Custom workflow automation",
      "Advanced API access and integrations",
      "Custom SLA and uptime guarantee",
      "24/7 premium support with live agents",
      "Integration with enterprise tools (SAP, Salesforce)",
      "SSO (Single Sign-On) and advanced authentication",
      "Real-time monitoring and performance analytics",
      "Tailored onboarding and employee training",
      "Data migration assistance",
      "Advanced custom reporting and dashboards",
    ],
  },
  {
    title: "Business plan",
    subtitle: "80,000",
    description: "Best for Medium Business.",
    features: [
      "200+ integrations",
      "Advanced reporting and analytics",
      "Up to 20 individual users",
      "40 GB individual data storage",
      "Priority chat and email support",
      "Multi-device access",
      "Team collaboration tools",
      "Task and project management features",
      "Role-based access control",
      "Monthly and quarterly insights reports",
      "Integration with Slack and Trello",
      "Custom branding options",
      "Advanced data export capabilities",
      "Enhanced cloud security",
      "Dedicated account manager",
    ],
  },
];
