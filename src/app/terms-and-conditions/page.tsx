import type { Metadata } from "next";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | Sublime Sports Apparel",
  description:
    "Review the Terms & Conditions governing your use of Sublime Sports Apparel's website, custom orders, quotations, and services.",
};

const sections: PolicySection[] = [
  {
    title: "Products & Services",
    icon: "shoppingBag",
    blocks: [
      {
        type: "paragraph",
        text: "Sublime Sports Apparel specializes in custom-designed sports apparel and accessories, including:",
      },
      {
        type: "list",
        items: [
          "Custom sports jerseys and team uniforms.",
          "Sublimated T-shirts and polo shirts.",
          "Hoodies, jackets, and other apparel.",
          "Embroidered, PVC, leather, woven, and sublimated patches.",
          "Custom apparel design and related services.",
        ],
      },
      {
        type: "paragraph",
        text: "Products are manufactured according to the specifications, artwork, and requirements provided or approved by the customer.",
      },
    ],
  },
  {
    title: "Quotations & Pricing",
    icon: "fileText",
    blocks: [
      {
        type: "paragraph",
        text: "All quotations are based on the product type, quantity, material, customization requirements, and shipping destination.",
      },
      {
        type: "paragraph",
        text: "Prices may vary depending on order quantity and product specifications. Shipping, setup, and other applicable charges will be explained in the quotation. Quotations are valid for the period stated in the quotation.",
      },
      {
        type: "paragraph",
        text: "Any changes to the order specifications after quotation approval may affect the final price. Additional charges may apply for special materials, complex designs, or requested modifications.",
      },
      {
        type: "paragraph",
        text: "A quotation does not constitute a confirmed order until the customer accepts the terms and completes the required payment arrangements.",
      },
    ],
  },
  {
    title: "Artwork & Design Approval",
    icon: "palette",
    blocks: [
      {
        type: "paragraph",
        text: "Customers are responsible for reviewing and approving all artwork, digital mockups, and product specifications before production.",
      },
      {
        type: "paragraph",
        text: "Please carefully check:",
      },
      {
        type: "list",
        items: [
          "Spelling, names, and numbers.",
          "Logo placement and design details.",
          "Colors and artwork.",
          "Sizes and quantities.",
          "Product specifications and customization requirements.",
        ],
      },
      {
        type: "paragraph",
        text: "Production will begin after the customer provides final approval. Sublime Sports Apparel is not responsible for errors in spelling, names, numbers, colors, or design details that were clearly shown in the approved artwork.",
      },
      {
        type: "paragraph",
        text: "Any requested changes after approval may result in additional charges and production delays.",
      },
    ],
  },
  {
    title: "Custom Orders & Production",
    icon: "clock",
    blocks: [
      {
        type: "paragraph",
        text: "All products are custom-made according to individual customer requirements.",
      },
      {
        type: "paragraph",
        text: "Production timelines are estimates and may vary depending on order size, design complexity, material availability, and production requirements.",
      },
      {
        type: "paragraph",
        text: "Unless otherwise agreed in writing, the estimated production timeline begins after final artwork approval and confirmation of the required payment. We make reasonable efforts to meet the agreed timelines and keep customers informed about significant delays.",
      },
    ],
  },
  {
    title: "Payment Terms",
    icon: "creditCard",
    blocks: [
      {
        type: "paragraph",
        text: "Payment terms will be communicated in the quotation or invoice. Orders must be confirmed through the agreed payment process, and production may not begin until the required payment has been received.",
      },
      {
        type: "paragraph",
        text: "Any applicable balance must be paid according to the agreed payment terms. Customers are responsible for providing accurate payment information. Additional charges resulting from approved order changes will be communicated before proceeding.",
      },
    ],
  },
  {
    title: "Shipping & Delivery",
    icon: "truck",
    blocks: [
      {
        type: "paragraph",
        text: "We offer shipping to customers in Canada, the United States, and other international destinations.",
      },
      {
        type: "paragraph",
        text: "Shipping times are estimates and may vary due to:",
      },
      {
        type: "list",
        items: [
          "Customs clearance procedures.",
          "Weather conditions.",
          "Courier delays.",
          "International shipping regulations.",
          "Other circumstances beyond our control.",
        ],
      },
      {
        type: "paragraph",
        text: "Customers are responsible for providing accurate shipping addresses and contact information. Any customs duties, import taxes, or additional charges will be handled according to the shipping and pricing terms agreed upon for the specific order.",
      },
    ],
  },
  {
    title: "Returns, Exchanges & Refunds",
    icon: "rotateCcw",
    blocks: [
      {
        type: "paragraph",
        text: "Because our products are custom-made, returns and exchanges are generally not accepted for products manufactured according to the customer's approved specifications.",
      },
      {
        type: "paragraph",
        text: "However, if a product arrives damaged, defective, or significantly different from the approved specifications, please contact us. Customers should provide clear photographs and order details so we can review the issue.",
      },
      {
        type: "paragraph",
        text: "After reviewing the matter, we may offer an appropriate solution, which could include:",
      },
      {
        type: "list",
        items: [
          "Product replacement.",
          "Remaking the affected items.",
          "A partial or full refund, where appropriate.",
        ],
      },
      {
        type: "paragraph",
        text: "Any approved resolution will depend on the nature of the issue and the applicable order terms. Nothing in this section limits any rights customers may have under applicable consumer protection laws.",
      },
    ],
  },
  {
    title: "Customer Responsibilities",
    icon: "userCheck",
    blocks: [
      {
        type: "paragraph",
        text: "Customers are responsible for:",
      },
      {
        type: "list",
        items: [
          "Providing accurate order information.",
          "Supplying correct logos, artwork, names, and numbers.",
          "Reviewing digital mockups before approval.",
          "Confirming quantities, sizes, colors, and specifications.",
          "Ensuring they have permission to use any logos, trademarks, or artwork supplied to us.",
        ],
      },
      {
        type: "paragraph",
        text: "Sublime Sports Apparel is not responsible for intellectual property violations resulting from artwork or materials supplied by customers.",
      },
    ],
  },
  {
    title: "Intellectual Property",
    icon: "shield",
    blocks: [
      {
        type: "paragraph",
        text: "All website content, including text, graphics, images, logos, and design elements belonging to Sublime Sports Apparel, is protected by applicable intellectual property laws.",
      },
      {
        type: "paragraph",
        text: "Customers retain responsibility for the rights to artwork, logos, and trademarks they provide. We will use customer-provided designs only for the purpose of fulfilling the relevant order, unless otherwise authorized or legally required.",
      },
    ],
  },
  {
    title: "Limitation of Liability",
    icon: "alertCircle",
    blocks: [
      {
        type: "paragraph",
        text: "To the extent permitted by applicable law, Sublime Sports Apparel shall not be liable for indirect, incidental, or consequential losses arising from the use of our website or services.",
      },
      {
        type: "paragraph",
        text: "Our responsibility regarding a specific order will be assessed based on the agreed order specifications and applicable laws. Nothing in these Terms & Conditions excludes liability that cannot legally be excluded.",
      },
    ],
  },
  {
    title: "Website Use",
    icon: "ban",
    blocks: [
      {
        type: "paragraph",
        text: "Visitors agree not to:",
      },
      {
        type: "list",
        items: [
          "Use our website for unlawful purposes.",
          "Submit false or misleading information.",
          "Attempt unauthorized access to our website or systems.",
          "Copy or misuse website content without permission.",
          "Interfere with website functionality or security.",
        ],
      },
      {
        type: "paragraph",
        text: "We reserve the right to restrict access to our website where necessary to protect our business and visitors.",
      },
    ],
  },
  {
    title: "Changes to These Terms",
    icon: "refreshCw",
    blocks: [
      {
        type: "paragraph",
        text: "Sublime Sports Apparel reserves the right to update or modify these Terms & Conditions when necessary. Updated terms will be published on this page with a revised effective date.",
      },
      {
        type: "paragraph",
        text: "Continued use of our website after updates are published constitutes acceptance of the revised terms, to the extent permitted by applicable law.",
      },
    ],
  },
  {
    title: "Governing Law",
    icon: "scale",
    blocks: [
      {
        type: "paragraph",
        text: "These Terms & Conditions shall be governed by the applicable laws of Ontario, Canada, where Sublime Sports Apparel is established, subject to mandatory consumer protection laws that may apply to customers in other jurisdictions.",
      },
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <PolicyPage
      eyebrow="Legal & Terms"
      title="Terms & Conditions"
      effectiveDate="November 30, 2026"
      intro={[
        "Welcome to Sublime Sports Apparel. These Terms & Conditions govern your use of our website, www.sublimesportsapparel.net, and the purchase of products and services offered by our company.",
        "By accessing our website, requesting a quotation, or placing an order with us, you agree to the following Terms & Conditions. Please read them carefully before proceeding with an order.",
      ]}
      sections={sections}
      contact={{
        intro:
          "For questions regarding these Terms & Conditions, quotations, orders, or our services, please contact us:",
        email: "sales@sublimesportsapparel.net",
        phone: "+1 (713) 367-1479",
        location: "Sublime Sports Apparel, Brampton, Ontario, Canada",
        website: "https://www.sublimesportsapparel.net",
        closingNote: [
          "Thank you for choosing Sublime Sports Apparel. We appreciate your business and look forward to serving you with quality custom apparel and patches.",
        ],
      }}
    />
  );
}
