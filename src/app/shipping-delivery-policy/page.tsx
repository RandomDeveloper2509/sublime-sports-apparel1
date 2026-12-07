import type { Metadata } from "next";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy | Sublime Sports Apparel",
  description:
    "Learn about production timelines, international shipping options, customs, tracking, and delivery at Sublime Sports Apparel.",
};

const sections: PolicySection[] = [
  {
    title: "Order Processing & Production",
    icon: "clock",
    blocks: [
      {
        type: "paragraph",
        text: "All products are custom-made according to customer requirements and approved designs.",
      },
      {
        type: "paragraph",
        text: "Production begins after:",
      },
      {
        type: "list",
        items: [
          "Order details and specifications are confirmed.",
          "Artwork or digital mockups are approved.",
          "Required payment is received according to the agreed payment terms.",
        ],
      },
      {
        type: "paragraph",
        text: "Our estimated production timelines are:",
      },
      {
        type: "list",
        items: [
          "Custom Patches: 2–3 weeks after mockup approval.",
          "Custom Apparel: 3–5 weeks after mockup approval.",
          "Shipping: 5–10 business days via tracked courier.",
          "Total Delivery: Typically 3–5 weeks from mockup approval.",
          "Express Orders: Rush production may be available upon request, depending on order quantity and production capacity.",
        ],
      },
      {
        type: "paragraph",
        text: "Production timelines may vary depending on design complexity, order quantity, material availability, and customization requirements. The confirmed production timeline will be communicated before the order is finalized.",
      },
    ],
  },
  {
    title: "Shipping & Delivery Options",
    icon: "truck",
    blocks: [
      {
        type: "paragraph",
        text: "We offer tracked shipping solutions to customers in Canada, the United States, and other international destinations.",
      },
      {
        type: "paragraph",
        text: "Depending on the order and destination, available shipping methods may include:",
      },
      {
        type: "list",
        items: [
          "Standard International Shipping.",
          "Express Courier Shipping.",
          "Priority Shipping for urgent orders.",
        ],
      },
      {
        type: "paragraph",
        text: "The available shipping method and estimated delivery time will be confirmed during the quotation or order confirmation process.",
      },
    ],
  },
  {
    title: "Estimated Delivery Time",
    icon: "package",
    blocks: [
      {
        type: "paragraph",
        text: "Shipping typically takes 5–10 business days depending on the destination, selected shipping method, and courier service. All orders ship with tracking.",
      },
      {
        type: "paragraph",
        text: "Please note that production time and shipping time are separate. Total delivery is typically 3–5 weeks from mockup approval. Express shipping options may be available for customers with urgent delivery requirements.",
      },
    ],
  },
  {
    title: "Shipping Charges",
    icon: "creditCard",
    blocks: [
      {
        type: "paragraph",
        text: "Shipping charges depend on the order quantity, package weight, dimensions, destination, and selected shipping service.",
      },
      {
        type: "paragraph",
        text: "Our quotations may include shipping and setup charges where specified. Any applicable additional shipping charges will be communicated to the customer before order confirmation.",
      },
    ],
  },
  {
    title: "International Shipping & Customs",
    icon: "globe",
    blocks: [
      {
        type: "paragraph",
        text: "We ship custom apparel and patches to international customers.",
      },
      {
        type: "paragraph",
        text: "International shipments may be subject to customs inspections, import duties, taxes, or other charges depending on the destination country's regulations.",
      },
      {
        type: "paragraph",
        text: "Unless specifically confirmed in writing as included in the order price, customers outside Canada are responsible for any import duties, taxes, or customs clearance charges. Customers are responsible for complying with applicable import regulations in their destination country.",
      },
    ],
  },
  {
    title: "Order Tracking",
    icon: "mapPin",
    blocks: [
      {
        type: "paragraph",
        text: "Where tracking is available, tracking information will be shared with the customer after the shipment has been dispatched.",
      },
      {
        type: "paragraph",
        text: "Customers can use the provided tracking number to follow their shipment through the relevant courier service. Tracking updates may take some time to appear in the courier's system.",
      },
    ],
  },
  {
    title: "Shipping Delays",
    icon: "alertCircle",
    blocks: [
      {
        type: "paragraph",
        text: "We make every reasonable effort to deliver orders within the estimated timeframe. However, delivery may occasionally be delayed due to circumstances beyond our control, including:",
      },
      {
        type: "list",
        items: [
          "Customs inspections and clearance delays.",
          "Courier service disruptions.",
          "Weather conditions.",
          "International transportation delays.",
          "Public holidays.",
          "Unexpected logistical or operational issues.",
        ],
      },
      {
        type: "paragraph",
        text: "We will make reasonable efforts to communicate significant delays and provide shipment updates when available.",
      },
    ],
  },
  {
    title: "Incorrect Shipping Information",
    icon: "fileText",
    blocks: [
      {
        type: "paragraph",
        text: "Customers are responsible for providing accurate shipping information, including:",
      },
      {
        type: "list",
        items: [
          "Full recipient name.",
          "Complete delivery address.",
          "City, state, and ZIP or postal code.",
          "Valid contact number.",
          "Any additional delivery instructions.",
        ],
      },
      {
        type: "paragraph",
        text: "Sublime Sports Apparel is not responsible for delivery issues caused by incorrect or incomplete shipping information provided by the customer. Additional charges may apply if a shipment needs to be redirected or reshipped.",
      },
    ],
  },
  {
    title: "Damaged or Missing Shipments",
    icon: "shield",
    blocks: [
      {
        type: "paragraph",
        text: "If your package arrives damaged or appears to be missing, please contact us as soon as possible.",
      },
      {
        type: "paragraph",
        text: "Please provide:",
      },
      {
        type: "list",
        items: [
          "Your order number.",
          "Tracking information.",
          "Photographs of any visible package or product damage, where applicable.",
        ],
      },
      {
        type: "paragraph",
        text: "We will review the situation and coordinate with the shipping provider when necessary to determine an appropriate resolution.",
      },
    ],
  },
  {
    title: "Delivery Confirmation",
    icon: "checkCircle",
    blocks: [
      {
        type: "paragraph",
        text: "Delivery is considered completed when the shipping carrier records the package as delivered to the address provided by the customer or to an authorized recipient.",
      },
      {
        type: "paragraph",
        text: "If you experience an issue with a shipment marked as delivered, please contact us so we can help investigate the matter.",
      },
    ],
  },
];

export default function ShippingDeliveryPolicyPage() {
  return (
    <PolicyPage
      eyebrow="Logistics & Fulfillment"
      title="Shipping & Delivery Policy"
      effectiveDate="November 30, 2026"
      intro={[
        "At Sublime Sports Apparel, we are committed to delivering quality custom apparel and patches to our customers in a timely and reliable manner.",
        "We serve customers across the United States and internationally, offering shipping solutions for custom sports jerseys, T-shirts, polo shirts, hoodies, jackets, and patches. Please review our Shipping & Delivery Policy to understand how production, shipping, and delivery are handled.",
      ]}
      sections={sections}
      contact={{
        intro:
          "If you have questions about production timelines, shipping methods, delivery estimates, or tracking information, please contact our team:",
        email: "sales@sublimesportsapparel.net",
        phone: "+1 (713) 367-1479",
        location: "Sublime Sports Apparel, Brampton, Ontario, Canada",
        website: "https://www.sublimesportsapparel.net",
        closingNote: [
          "We appreciate your trust in Sublime Sports Apparel and look forward to delivering quality custom apparel and patches to your team or business.",
        ],
      }}
    />
  );
}
