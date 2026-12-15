import Link from "next/link";
import Container from "@/components/common/Container";
import RevealAnimation from "@/components/animations/RevealAnimation";
import { SITE } from "@/data/content";
import s from "@/styles/components/PrivacyPolicy.module.css";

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
    id: "introduction",
    title: "Introduction",
    intro: `${SITE.name} ("we", "us", "our") respects your privacy. This policy explains what personal information we collect when you visit our website, fill in our enquiry or consultation forms, or contact us on WhatsApp, and how we use and protect it. By using this website you agree to the practices described here.`,
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    intro: "We only collect the details you choose to give us, mainly through our contact form and consultation popup:",
    items: [
      "Your name and phone number",
      "Your email address (optional)",
      "Project details such as property type, project location, estimated budget and your requirements",
      "Your preferred contact method and whether you want updates on WhatsApp",
      "Anything else you share when you message or call us",
    ],
    outro: "We do not ask for payment card details, bank details or government ID numbers through this website.",
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    items: [
      "To reply to your enquiry and arrange a design consultation",
      "To prepare quotes, design proposals and project timelines",
      "To send project updates or follow-ups, including on WhatsApp where you have agreed to this",
      "To improve our website, services and customer experience",
      "To meet legal or accounting obligations where required",
    ],
  },
  {
    id: "whatsapp-forms",
    title: "How our forms and WhatsApp work",
    intro: `Our contact form and consultation popup do not store your details on our website. When you submit them, your browser opens WhatsApp with a prefilled message addressed to ${SITE.whatsappDisplay}. Nothing reaches us until you press Send in WhatsApp. Once you send it, the message is handled by WhatsApp under its own terms and privacy policy, and we will have your number and the details in that message.`,
  },
  {
    id: "cookies-third-party",
    title: "Cookies and third-party content",
    intro:
      "We do not use cookies to track you for advertising. Some content on our pages is provided by other services, such as embedded Google Maps, videos and images. These providers may set their own cookies or collect technical data like your IP address when that content loads. We do not control this, so please review their privacy policies if you are concerned.",
  },
  {
    id: "sharing",
    title: "Sharing your information",
    intro: "We do not sell or rent your personal information. We may share it only:",
    items: [
      "With our designers, project managers and site teams, so they can work on your project",
      "With vendors or contractors, only the details needed to deliver your work",
      "With service providers who help us run our website and communications",
      "When required by law, a court order or a government authority",
    ],
  },
  {
    id: "retention",
    title: "How long we keep it",
    intro:
      "We keep your information for as long as needed to respond to your enquiry, deliver your project and provide after-sales support, and for any period the law requires. When it is no longer needed, we delete it or make it anonymous.",
  },
  {
    id: "security",
    title: "Keeping your information safe",
    intro:
      "We take reasonable steps to protect your information from loss, misuse and unauthorised access, and we limit access to the people who need it. No method of sending data over the internet is completely secure, so we cannot guarantee absolute security.",
  },
  {
    id: "your-rights",
    title: "Your choices and rights",
    items: [
      "Ask what personal information we hold about you",
      "Ask us to correct information that is wrong or incomplete",
      "Ask us to delete your information, unless we must keep it by law",
      "Opt out of follow-up messages at any time by telling us",
    ],
    outro: "To make a request, contact us using the details below and we will respond within a reasonable time.",
  },
  {
    id: "children",
    title: "Children's privacy",
    intro:
      "Our website and services are meant for adults. We do not knowingly collect personal information from children under 18. If you believe a child has shared information with us, please contact us and we will remove it.",
  },
  {
    id: "changes",
    title: "Changes to this policy",
    intro: `We may update this policy from time to time. The latest version will always be on this page, with the "last updated" date at the top. Please check back occasionally.`,
  },
];

export default function PrivacyContent() {
  return (
    <section className={s.section} aria-label="Privacy policy">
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
                  {sec.intro && <p>{sec.intro}</p>}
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
                <p>If you have any questions about this policy or how we handle your information, reach out to us:</p>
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