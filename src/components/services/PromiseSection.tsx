import { PencilRuler, ShieldCheck } from "lucide-react";
import Container from "@/components/common/Container";
import RevealAnimation from "@/components/animations/RevealAnimation";
import s from "@/styles/components/PromiseSection.module.css";

const PROMISES = [
  {
    icon: ShieldCheck,
    tag: "7 Years of Warranty",
    title: "7-Year Assurance",
    desc: "Enjoy a 7-year warranty covering workmanship and material defects, subject to warranty terms.",
  },
  {
    icon: PencilRuler,
    tag: "Complimentary Design Services",
    title: "100% Design Fee Adjustment",
    desc: "Get expert consultation and professional interior designing at no upfront cost. Your entire design fee is adjusted against the final execution cost when you proceed with us.",
  },
] as const;

export default function PromiseSection() {
  return (
    <section className={s.section} aria-labelledby="promise-title">
      <Container>
        <RevealAnimation>
          <header className={s.head}>
            <span className={s.eyebrow}>
              <i aria-hidden /> Our promise to you
            </span>
            <h2 id="promise-title">
              More Than Beautiful Designs. <em>A Promise of Lasting Trust.</em>
            </h2>
            <p>
              Enjoy complete peace of mind with transparent pricing, complimentary design services, and long-term
              quality assurance.
            </p>
          </header>
        </RevealAnimation>

        <ul className={s.grid}>
          {PROMISES.map((p, i) => {
            const Icon = p.icon;
            return (
              <li key={p.title}>
                <RevealAnimation delay={i * 0.1} y={24} className={s.card}>
                  <span className={s.icon}>
                    <Icon size={26} />
                  </span>
                  <span className={s.tag}>{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </RevealAnimation>
              </li>
            );
          })}
        </ul>

        <RevealAnimation delay={0.15} y={24}>
          <div className={s.banner}>
            <h3>
              Your Dream Space. <em>Our Responsibility.</em>
            </h3>
            <p>From the first consultation to the final finish, we make your interior journey worry-free.</p>
          </div>
        </RevealAnimation>
      </Container>
    </section>
  );
}