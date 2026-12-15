import Link from "next/link";
import Container from "@/components/common/Container";
import RevealAnimation from "@/components/animations/RevealAnimation";
import { SITE } from "@/data/content";
import s from "@/styles/components/TermsConditions.module.css";

const UPDATED = "15 December 2026";

type Section = {
  id: string;
  title: string;
  intro?: string;
  items?: string[];
  outro?: string;
};

const SECTIONS: Section[] = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    intro: `These Terms & Conditions apply to your use of the ${SITE.name} website and to any interior design, execution or furniture services we provide. By using this website or engaging us for a project, you agree to these terms. If you do not agree, please do not use the website or our services.`,
  },
  {
    id: "our-services",
    title: "Our services",
    intro:
      "We offer residential and commercial interior design, turnkey execution and custom furniture. The exact scope of any project, including the rooms, deliverables, materials and specifications, is set out in the written quotation, design proposal or agreement we share with you. Information on this website is for general guidance and is not a binding offer.",
  },
  {
    id: "enquiries",
    title: "Enquiries and consultations",
    intro: `When you use our contact form or consultation popup, your browser opens WhatsApp with a prefilled message to ${SITE.whatsappDisplay}. Your enquiry reaches us only after you press Send in WhatsApp. Submitting an enquiry or booking a consultation does not create a contract for design or execution work. A project begins only when both sides agree on the scope and price in writing.`,
  },
  {
    id: "quotes-pricing",
    title: "Quotes and pricing",
    items: [
      "Quotations are based on the details, measurements and requirements available at the time and are valid for the period stated in them",
      "Prices may change if the scope, materials, specifications or site conditions change",
      "Photographs, 3D visuals and material samples are for reference, and minor differences in colour, grain and finish can occur in the final work",
      "Applicable taxes are charged as per the law in force",
    ],
  },
  {
    id: "design-fee",
    title: "Design services and fee adjustment",
    intro:
      "Initial consultation and design services are offered at no upfront cost. If you proceed with us for execution, your design fee is adjusted against the final execution cost, as described on our Services page. If you choose not to proceed, we may charge for design work already completed, in line with what is agreed in writing before the design stage begins.",
  },
  {
    id: "payments",
    title: "Payments",
    items: [
      "The payment schedule, including the advance and the stage-wise instalments, is stated in your quotation or agreement",
      "Work on the next stage may begin only after the payment due for the current stage is received",
      "Delayed payments may lead to a delay in the project timeline",
      "Please pay only into the account details given in our official quotation or invoice, and confirm them with us if anything looks unusual",
    ],
  },
  {
    id: "timelines",
    title: "Timelines and delivery",
    intro:
      "We plan every project with a target timeline and work to hand over on time. Timelines depend on timely approvals, payments, site access and availability of materials. Delays caused by factors outside our control, such as late approvals or changes from you, society or building restrictions, weather, material shortages or events beyond reasonable control, may extend the schedule.",
  },
  {
    id: "changes",
    title: "Changes to the scope",
    intro:
      "If you ask for changes after a design or quotation has been approved, we will tell you how it affects the cost and timeline. Changes begin only after you approve them in writing, including by message or email. Work already completed or materials already ordered for the earlier design may be chargeable.",
  },
  {
    id: "client-responsibilities",
    title: "Your responsibilities",
    items: [
      "Provide accurate information, measurements, drawings and approvals on time",
      "Give our team safe and timely access to the site, along with required permissions from your building, society or landlord",
      "Make sure utilities such as water and electricity are available for the work",
      "Not hire other contractors to work on the same scope without telling us, as this can affect quality and warranty",
    ],
  },
  {
    id: "warranty",
    title: "Warranty and after-sales support",
    intro:
      "We offer a 7-year warranty covering workmanship and material defects, subject to the warranty terms provided with your project. The warranty generally does not cover:",
    items: [
      "Normal wear and tear, and damage from misuse, accidents or improper cleaning",
      "Damage from water leakage, seepage, dampness or structural issues in the building",
      "Changes or repairs made by anyone other than us or our approved team",
      "Products and appliances that carry their own manufacturer's warranty, which are covered by that warranty",
      "Natural variations in wood, stone and similar materials",
    ],
    outro: "To make a warranty claim, contact us with your project details and photographs of the issue.",
  },
  {
    id: "cancellation",
    title: "Cancellation and refunds",
    intro:
      "If you wish to cancel a project, please tell us in writing. Amounts paid are adjusted against work already done, materials already ordered or made-to-measure for your project, and any other costs we have incurred. Any refund that is due, and the time it takes, will follow the terms of your agreement.",
  },
  {
    id: "intellectual-property",
    title: "Designs and intellectual property",
    intro: `All designs, drawings, 3D visuals, layouts and other creative work prepared by ${SITE.name} remain our intellectual property until the related fees are paid in full. You may use them for your own project, but you may not copy, reuse, sell or share them with a third party for another project without our written permission. With your consent, we may photograph or film completed projects for our portfolio and marketing, and we will not share your personal contact details when doing so.`,
  },
  {
    id: "website-use",
    title: "Using this website",
    items: [
      "Use the website only for lawful purposes",
      "Do not attempt to damage, disrupt or gain unauthorised access to the website",
      "Do not copy or reuse our text, images, videos or designs without permission",
    ],
    outro:
      "The website may contain links or embedded content from other services. We are not responsible for their content or practices.",
  },
  {
    id: "liability",
    title: "Limitation of liability",
    intro:
      "We take care to keep the website accurate and available, but we provide it as is, without guarantees that it will always be error-free or uninterrupted. To the extent permitted by law, we are not liable for indirect or consequential losses arising from the use of this website or from delays outside our reasonable control. Our liability for any project is limited to the amount paid by you for the part of the work in question.",
  },
  {
    id: "privacy",
    title: "Privacy",
    intro:
      "How we collect and use your personal information is explained in our Privacy Policy, which forms part of these terms.",
  },
  {
    id: "governing-law",
    title: "Governing law and disputes",
    intro:
      "These terms are governed by the laws of India. We prefer to resolve any concern through a direct conversation first. If it cannot be resolved that way, the courts at Gurugram, Haryana will have jurisdiction.",
  },
  {
    id: "updates",
    title: "Changes to these terms",
    intro:
      'We may update these terms from time to time. The latest version will always be on this page with the "last updated" date. Continued use of the website or our services after a change means you accept the updated terms.',
  },
];

export default function TermsContent() {
  return (
    <section className={s.section} aria-label="Terms and conditions">
      <Container>
        <div className={s.layout}>
          {/* ---------- table of contents ---------- */}
          <aside className={s.toc} aria-label="On this page">
            <p className={s.tocTitle}>On this page</p>
            <ol>
              {SECTIONS.map((sec, i) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {sec.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact">
                  <span>{String(SECTIONS.length + 1).padStart(2, "0")}</span>
                  Contact us
                </a>
              </li>
            </ol>
          </aside>

          {/* ---------- content ---------- */}
          <div className={s.content}>
            <RevealAnimation>
              <p className={s.updated}>
                <i aria-hidden /> Last updated: {UPDATED}
              </p>
            </RevealAnimation>

            {SECTIONS.map((sec, i) => (
              <RevealAnimation key={sec.id} y={20}>
                <article id={sec.id} className={s.block}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <h2>{sec.title}</h2>
                  {sec.id === "privacy" ? (
                    <p>
                      How we collect and use your personal information is explained in our{" "}
                      <Link href="/privacy-policy/" className={s.inline}>
                        Privacy Policy
                      </Link>
                      , which forms part of these terms.
                    </p>
                  ) : (
                    sec.intro && <p>{sec.intro}</p>
                  )}
                  {sec.items && (
                    <ul className={s.list}>
                      {sec.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  )}
                  {sec.outro && <p>{sec.outro}</p>}
                </article>
              </RevealAnimation>
            ))}

            <RevealAnimation y={20}>
              <article id="contact" className={`${s.block} ${s.contact}`}>
                <span className={s.num}>{String(SECTIONS.length + 1).padStart(2, "0")}</span>
                <h2>Contact us</h2>
                <p>If you have any questions about these terms, reach out to us:</p>
                <ul className={s.contactList}>
                  <li>
                    <strong>Phone / WhatsApp</strong>
                    <a href={SITE.phoneHref}>{SITE.phone}</a>
                  </li>
                  <li>
                    <strong>Address</strong>
                    <address>{SITE.address}</address>
                  </li>
                  <li>
                    <strong>Hours</strong>
                    <span>{SITE.hours}</span>
                  </li>
                </ul>
                <Link href="/contact/" className={s.link}>
                  Go to the contact page
                </Link>
              </article>
            </RevealAnimation>
          </div>
        </div>
      </Container>
    </section>
  );
}