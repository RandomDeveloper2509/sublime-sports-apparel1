import type { Metadata } from "next";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Sublime Sports Apparel",
  description:
    "Learn how Sublime Sports Apparel collects, uses, shares, and protects your personal information.",
};

const sections: PolicySection[] = [
  {
    title: "Information We Collect",
    icon: "database",
    blocks: [
      {
        type: "paragraph",
        text: "We may collect the following information when you interact with our website or services:",
      },
      {
        type: "list",
        items: [
          "Personal Information: Name, email address, phone number, company name, and billing or shipping address.",
          "Order Information: Product details, quantities, sizes, colors, artwork, logos, customization requirements, and order history.",
          "Payment Information: Payment-related details required to process transactions. Payments may be handled by third-party payment providers.",
          "Communication Information: Messages, inquiries, quotation requests, and other information you provide when contacting us.",
          "Website Information: IP address, browser type, device information, and website usage data, where collected through cookies or similar technologies.",
        ],
      },
    ],
  },
  {
    title: "How We Use Your Information",
    icon: "eye",
    blocks: [
      {
        type: "paragraph",
        text: "We use the information we collect for legitimate business purposes, including:",
      },
      {
        type: "list",
        items: [
          "Processing and managing customer orders.",
          "Preparing quotations and invoices.",
          "Creating custom designs and digital mockups.",
          "Communicating about products, samples, and order updates.",
          "Arranging production, shipping, and delivery.",
          "Responding to customer questions and support requests.",
          "Improving our website, products, and customer experience.",
          "Sending promotional emails and special offers where permitted.",
        ],
      },
    ],
  },
  {
    title: "Sharing Your Information",
    icon: "users",
    blocks: [
      {
        type: "paragraph",
        text: "Sublime Sports Apparel does not sell customer personal information as part of its ordinary business operations.",
      },
      {
        type: "paragraph",
        text: "We may share necessary information with trusted third-party service providers when required to operate our business, including:",
      },
      {
        type: "list",
        items: [
          "Payment processing companies.",
          "Shipping and delivery companies.",
          "Website hosting and technology providers.",
          "Business and communication service providers.",
        ],
      },
      {
        type: "paragraph",
        text: "These providers may access information only as necessary to perform their services, subject to applicable arrangements and legal requirements.",
      },
      {
        type: "paragraph",
        text: "We may also disclose information when required by law or to protect our legal rights and business operations.",
      },
    ],
  },
  {
    title: "Payment Security",
    icon: "creditCard",
    blocks: [
      {
        type: "paragraph",
        text: "We take reasonable steps to protect payment-related information.",
      },
      {
        type: "paragraph",
        text: "Payments may be processed through third-party payment providers, such as PayPal or other available payment services. We do not intend to collect or store complete payment card details on our website.",
      },
      {
        type: "paragraph",
        text: "Please review the privacy policies of the payment providers you use for additional information about their data practices.",
      },
    ],
  },
  {
    title: "Cookies and Tracking Technologies",
    icon: "cookie",
    blocks: [
      {
        type: "paragraph",
        text: "Our website may use cookies and similar technologies to improve website functionality, understand visitor activity, and enhance the browsing experience.",
      },
      {
        type: "paragraph",
        text: "Cookies may help us:",
      },
      {
        type: "list",
        items: [
          "Understand how visitors use our website.",
          "Improve website performance.",
          "Remember certain website preferences.",
          "Analyze website traffic and visitor activity.",
        ],
      },
      {
        type: "paragraph",
        text: "You can manage or disable cookies through your browser settings. Some website features may not function properly if cookies are disabled.",
      },
    ],
  },
  {
    title: "Protection of Your Information",
    icon: "lock",
    blocks: [
      {
        type: "paragraph",
        text: "We take reasonable administrative and technical measures to protect personal information against unauthorized access, loss, misuse, alteration, or disclosure.",
      },
      {
        type: "paragraph",
        text: "However, no method of transmitting or storing information online can be guaranteed to be completely secure.",
      },
    ],
  },
  {
    title: "Data Retention",
    icon: "clock",
    blocks: [
      {
        type: "paragraph",
        text: "We retain personal information only for as long as reasonably necessary to fulfill the purposes described in this Privacy Policy, including order processing, customer service, business records, legal obligations, and dispute resolution.",
      },
      {
        type: "paragraph",
        text: "When information is no longer required, we take reasonable steps to delete or securely dispose of it.",
      },
    ],
  },
  {
    title: "Your Privacy Rights",
    icon: "userCheck",
    blocks: [
      {
        type: "paragraph",
        text: "Depending on your location and applicable privacy laws, you may have the right to:",
      },
      {
        type: "list",
        items: [
          "Request access to the personal information we hold about you.",
          "Request corrections to inaccurate information.",
          "Request deletion of your personal information.",
          "Request information about how your data is collected and used.",
          "Opt out of certain marketing communications.",
          "Exercise other privacy rights available under applicable laws.",
        ],
      },
      {
        type: "paragraph",
        text: "To make a privacy-related request, please contact us using the information provided below.",
      },
      {
        type: "paragraph",
        text: "We may need to verify your identity before processing certain requests.",
      },
    ],
  },
  {
    title: "Third-Party Websites",
    icon: "globe",
    blocks: [
      {
        type: "paragraph",
        text: "Our website may contain links to third-party websites or services.",
      },
      {
        type: "paragraph",
        text: "Sublime Sports Apparel is not responsible for the privacy practices, policies, or content of external websites. We encourage visitors to review the privacy policies of those websites before providing personal information.",
      },
    ],
  },
  {
    title: "Children's Privacy",
    icon: "shield",
    blocks: [
      {
        type: "paragraph",
        text: "Our website and services are intended for general business and consumer use and are not directed toward children under the age of 13.",
      },
      {
        type: "paragraph",
        text: "We do not knowingly collect personal information directly from children under 13 without the required parental consent.",
      },
      {
        type: "paragraph",
        text: "If you believe a child has provided personal information to us, please contact us so we can review the matter and take appropriate action.",
      },
    ],
  },
  {
    title: "Changes to This Privacy Policy",
    icon: "refreshCw",
    blocks: [
      {
        type: "paragraph",
        text: "We may update this Privacy Policy from time to time to reflect changes in our business practices, website features, or applicable legal requirements.",
      },
      {
        type: "paragraph",
        text: "Any updates will be posted on this page with a revised effective date.",
      },
      {
        type: "paragraph",
        text: "We encourage visitors to review this page periodically.",
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      effectiveDate="November 30, 2026"
      intro={[
        "At Sublime Sports Apparel, accessible at www.sublimesportsapparel.net, we respect your privacy and are committed to protecting your personal information.",
        "This Privacy Policy explains what information we collect, how we use it, when we share it, and how we protect your information when you visit our website, request a quote, place an order, or communicate with our team.",
      ]}
      sections={sections}
      contact={{
        intro:
          "If you have questions, concerns, or requests regarding this Privacy Policy or the way we handle your personal information, please contact us:",
        email: "sales@sublimesportsapparel.net",
        phone: "+1 (713) 367-1479",
        location: "Sublime Sports Apparel, Brampton, Ontario, Canada",
        website: "https://www.sublimesportsapparel.net",
        closingNote: [
          "We appreciate your trust in Sublime Sports Apparel and are committed to handling your information responsibly.",
          "Thank you for choosing Sublime Sports Apparel.",
        ],
      }}
    />
  );
}
