import type { Metadata } from "next";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Return & Refund Policy | Sublime Sports Apparel",
  description:
    "Review the Return & Refund Policy for custom-made sports apparel and patches at Sublime Sports Apparel.",
};

const sections: PolicySection[] = [
  {
    title: "Custom-Made Products",
    icon: "shoppingBag",
    blocks: [
      {
        type: "paragraph",
        text: "Most products offered by Sublime Sports Apparel are custom-made according to individual customer specifications. These may include:",
      },
      {
        type: "list",
        items: [
          "Custom sports jerseys and team uniforms.",
          "Sublimated T-shirts and polo shirts.",
          "Hoodies, jackets, and other custom apparel.",
          "Embroidered, PVC, leather, woven, and sublimated patches.",
          "Other personalized apparel and accessories.",
        ],
      },
      {
        type: "paragraph",
        text: "Since these products are manufactured specifically for each customer, we generally do not accept returns or exchanges for reasons such as a change of mind, incorrect information supplied by the customer, or a change in design preference after production approval.",
      },
      {
        type: "paragraph",
        text: "This does not affect any rights customers may have under applicable consumer protection laws.",
      },
    ],
  },
  {
    title: "Artwork & Order Approval",
    icon: "palette",
    blocks: [
      {
        type: "paragraph",
        text: "Before production begins, customers are provided with artwork, digital mockups, or product specifications for review and approval, as applicable.",
      },
      {
        type: "paragraph",
        text: "Customers are responsible for carefully checking:",
      },
      {
        type: "list",
        items: [
          "Spelling, names, and numbers.",
          "Colors and design elements.",
          "Logo placement and artwork.",
          "Sizes and quantities.",
          "Fabric and product specifications.",
        ],
      },
      {
        type: "paragraph",
        text: "Once the customer approves the final design and specifications, production proceeds accordingly. Sublime Sports Apparel is not responsible for errors that were clearly displayed in the approved artwork or specifications.",
      },
    ],
  },
  {
    title: "Damaged or Defective Products",
    icon: "alertCircle",
    blocks: [
      {
        type: "paragraph",
        text: "We carefully review our products to maintain quality standards. If you receive products that are damaged, defective, or significantly different from the approved specifications due to a manufacturing error, please contact us.",
      },
      {
        type: "paragraph",
        text: "We request that customers:",
      },
      {
        type: "list",
        items: [
          "Contact us within 7 days of receiving the order.",
          "Provide the order number and relevant details.",
          "Share clear photographs or videos showing the issue.",
          "Explain the nature of the problem.",
        ],
      },
      {
        type: "paragraph",
        text: "Our team will review the claim and determine an appropriate resolution.",
      },
    ],
  },
  {
    title: "Incorrect or Missing Items",
    icon: "package",
    blocks: [
      {
        type: "paragraph",
        text: "If you receive an incorrect product, quantity, size, or item that does not match the confirmed order specifications, please notify us within 7 days of delivery.",
      },
      {
        type: "paragraph",
        text: "After reviewing the order details, we will work with you to resolve the issue. Depending on the circumstances, an appropriate solution may include replacement, correction, or refund for the affected items.",
      },
    ],
  },
  {
    title: "Returns & Replacements",
    icon: "rotateCcw",
    blocks: [
      {
        type: "paragraph",
        text: "Returns or replacements may be considered in cases involving:",
      },
      {
        type: "list",
        items: [
          "Manufacturing defects.",
          "Products damaged during production or delivery.",
          "Incorrect products supplied by us.",
          "Significant differences between the approved specifications and delivered products.",
        ],
      },
      {
        type: "paragraph",
        text: "Any return or replacement must be discussed and authorized by our team before the products are shipped back. We will provide return instructions where applicable. Customers should not send products back without receiving prior authorization.",
      },
    ],
  },
  {
    title: "Refund Policy",
    icon: "creditCard",
    blocks: [
      {
        type: "paragraph",
        text: "Refunds may be considered when:",
      },
      {
        type: "list",
        items: [
          "An order cannot be fulfilled by Sublime Sports Apparel.",
          "A confirmed manufacturing issue cannot reasonably be resolved through replacement or correction.",
          "A refund is otherwise appropriate under the agreed order terms or applicable law.",
        ],
      },
      {
        type: "paragraph",
        text: "Approved refunds will generally be issued through the original payment method, where possible. Processing times may vary depending on the payment provider or financial institution.",
      },
    ],
  },
  {
    title: "Order Cancellation",
    icon: "ban",
    blocks: [
      {
        type: "paragraph",
        text: "Customers who wish to cancel an order should contact us as soon as possible. Orders may be eligible for cancellation before production begins.",
      },
      {
        type: "paragraph",
        text: "Once production has started, cancellation may not be possible. If materials have been purchased or production work has been completed, applicable costs may be deducted where permitted by law and agreed order terms. Any cancellation request will be reviewed individually.",
      },
    ],
  },
  {
    title: "Shipping Costs for Returns",
    icon: "truck",
    blocks: [
      {
        type: "paragraph",
        text: "If a return or replacement is approved due to a verified manufacturing error or an issue caused by Sublime Sports Apparel, we will discuss the appropriate return shipping arrangements with the customer.",
      },
      {
        type: "paragraph",
        text: "For other approved returns, shipping costs may be the customer's responsibility, subject to applicable laws and the agreed return terms.",
      },
    ],
  },
  {
    title: "Non-Returnable Situations",
    icon: "shield",
    blocks: [
      {
        type: "paragraph",
        text: "Returns, exchanges, or refunds are generally not available for:",
      },
      {
        type: "list",
        items: [
          "Custom products manufactured according to approved artwork.",
          "Products with spelling, number, or design details approved by the customer.",
          "Changes in customer preferences after production approval.",
          "Incorrect sizes or specifications supplied or approved by the customer.",
          "Minor variations in color, appearance, or printing that may occur due to differences in screens, materials, or manufacturing processes.",
        ],
      },
      {
        type: "paragraph",
        text: "This section does not exclude remedies required by applicable law.",
      },
    ],
  },
  {
    title: "How to Request a Return or Refund",
    icon: "helpCircle",
    blocks: [
      {
        type: "paragraph",
        text: "To submit a return, replacement, or refund request, please contact our customer service team with the following information:",
      },
      {
        type: "list",
        items: [
          "Customer name.",
          "Order or invoice number.",
          "Description of the issue.",
          "Clear photographs or videos, where applicable.",
        ],
      },
      {
        type: "paragraph",
        text: "Our team will review your request and respond with the next steps.",
      },
    ],
  },
  {
    title: "Policy Updates",
    icon: "refreshCw",
    blocks: [
      {
        type: "paragraph",
        text: "Sublime Sports Apparel reserves the right to update this Return & Refund Policy when necessary. Any changes will be published on this page with an updated effective date. We encourage customers to review this policy before placing an order.",
      },
    ],
  },
];

export default function ReturnRefundPolicyPage() {
  return (
    <PolicyPage
      eyebrow="Customer Care & Policies"
      title="Return & Refund Policy"
      effectiveDate="November 30, 2026"
      intro={[
        "At Sublime Sports Apparel, customer satisfaction and product quality are important to us. We take pride in producing custom apparel and patches according to our customers' requirements and approved mockups.",
        "All items are custom-made, so we can't accept returns or exchanges for change of mind or sizing errors. If your order arrives misprinted, damaged or different from your approved mockup, contact us within 7 days of delivery with photos, and we will reprint or refund the affected items.",
      ]}
      sections={sections}
      contact={{
        intro:
          "For questions about returns, replacements, cancellations, or refunds, please contact us:",
        email: "sales@sublimesportsapparel.net",
        phone: "+1 (713) 367-1479",
        location: "Sublime Sports Apparel, Brampton, Ontario, Canada",
        website: "https://www.sublimesportsapparel.net",
        closingNote: [
          "Thank you for choosing Sublime Sports Apparel. We value your business and remain committed to providing quality custom products and reliable customer service.",
        ],
      }}
    />
  );
}
