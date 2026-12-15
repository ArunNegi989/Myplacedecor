"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Button from "@/components/common/Button";
import { IMG, img } from "@/data/images";
import { SITE, whatsappLink } from "@/data/content";
import s from "@/styles/components/PopupForm.module.css";

const DELAY_MS = 5000; // popup kitni der baad dikhe
const STORAGE_KEY = "popup-form-done"; // ek session mein sirf ek baar
const PROPERTY_TYPES = ["1 BHK", "2 BHK", "3 BHK", "4+ BHK / Duplex"];
const CITIES = ["Gurugram", "Delhi", "Noida", "Faridabad", "Ghaziabad", "Other"];
const EASE = [0.22, 1, 0.36, 1] as const;

type Errors = { name?: string; phone?: string };

function validate(name: string, phone: string): Errors {
  const e: Errors = {};
  if (name.trim().length < 2) e.name = "Please enter your name.";
  const digits = phone.replace(/\D/g, "");
  if (digits.length !== 10) e.phone = "Enter a valid 10-digit mobile number.";
  else if (!/^[6-9]/.test(digits)) e.phone = "Mobile numbers start with 6, 7, 8 or 9.";
  return e;
}

export default function PopupForm() {
  const [open, setOpen] = useState(false);
  const [property, setProperty] = useState(PROPERTY_TYPES[0]);
  const [city, setCity] = useState(CITIES[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [updates, setUpdates] = useState(true);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState({ name: false, phone: false });
  const nameRef = useRef<HTMLInputElement>(null);

  // 5 second baad popup kholo (agar pehle band nahi kiya)
  useEffect(() => {
    let done = false;
    try {
      done = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {}
    if (done) return;
    const t = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  // scroll lock + Esc se band + first field focus
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const f = window.setTimeout(() => nameRef.current?.focus(), 400);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(f);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  };

  const onName = (v: string) => {
    setName(v);
    if (touched.name) setErrors(validate(v, phone));
  };
  const onPhone = (v: string) => {
    const clean = v.replace(/[^\d\s]/g, "").slice(0, 12);
    setPhone(clean);
    if (touched.phone) setErrors(validate(name, clean));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(name, phone);
    setErrors(found);
    setTouched({ name: true, phone: true });
    if (found.name) return nameRef.current?.focus();
    if (found.phone) return document.getElementById("pf-phone")?.focus();

    const msg = [
      `*Free Design Consultation — ${SITE.name}*`,
      "",
      `*Name:* ${name.trim()}`,
      `*Phone:* +91 ${phone.trim()}`,
      `*Property Type:* ${property}`,
      `*City:* ${city}`,
      `*WhatsApp updates:* ${updates ? "Yes" : "No"}`,
      "",
      "_Sent from the website popup form_",
    ].join("\n");

    const url = whatsappLink(msg);
    // submit handler ke andar hi open karo taaki pop-up blocker na roke
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
    close();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={s.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            className={s.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pf-title"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <button type="button" className={s.close} onClick={close} aria-label="Close popup">
              <X size={18} />
            </button>

            {/* Left: image panel */}
            <div className={s.media} style={{ backgroundImage: `url(${img(IMG.livingSage, 900)})` }}>
              <div className={s.mediaOverlay}>
                <span className={s.brand}>{SITE.name}</span>
                <div className={s.offer}>
                  <small>Premium Interiors</small>
                  <strong>Free Design Consultation</strong>
                  <span>Personalised designs · On-time delivery · After-sales support</span>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <form className={s.form} onSubmit={submit} noValidate>
             <h2 id="pf-title" className={s.title}>
  <span className={s.eyebrow}>
    <i aria-hidden /> Free consultation
  </span>
  Get a <em>free design consultation</em>
</h2>

              <div className={s.group}>
                <span className={s.label}>Property type</span>
                <div className={s.chips} role="radiogroup" aria-label="Property type">
                  {PROPERTY_TYPES.map((p) => (
                    <label key={p} className={s.chip}>
                      <input
                        type="radio"
                        name="property"
                        value={p}
                        checked={property === p}
                        onChange={() => setProperty(p)}
                      />
                      <span>{p}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className={s.group}>
                <label className={s.label} htmlFor="pf-city">
                  City
                </label>
                <div className={s.selectWrap}>
                  <select id="pf-city" value={city} onChange={(e) => setCity(e.target.value)}>
                    {CITIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} aria-hidden />
                </div>
              </div>

              <div className={s.group}>
                <label className={s.label} htmlFor="pf-name">
                  Your name
                </label>
                <input
                  ref={nameRef}
                  id="pf-name"
                  className={s.input}
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => onName(e.target.value)}
                  onBlur={() => {
                    setTouched((t) => ({ ...t, name: true }));
                    setErrors(validate(name, phone));
                  }}
                  aria-invalid={touched.name && errors.name ? true : undefined}
                />
                {touched.name && errors.name && (
                  <span className={s.error}>
                    <AlertCircle size={13} aria-hidden /> {errors.name}
                  </span>
                )}
              </div>

              <div className={s.group}>
                <label className={s.label} htmlFor="pf-phone">
                  Mobile number
                </label>
                <div className={s.phoneRow}>
                  <span className={s.code}>+91</span>
                  <input
                    id="pf-phone"
                    className={s.phoneInput}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    placeholder="98765 43210"
                    value={phone}
                    onChange={(e) => onPhone(e.target.value)}
                    onBlur={() => {
                      setTouched((t) => ({ ...t, phone: true }));
                      setErrors(validate(name, phone));
                    }}
                    aria-invalid={touched.phone && errors.phone ? true : undefined}
                  />
                </div>
                {touched.phone && errors.phone && (
                  <span className={s.error}>
                    <AlertCircle size={13} aria-hidden /> {errors.phone}
                  </span>
                )}
              </div>

              <label className={s.check}>
                <input type="checkbox" checked={updates} onChange={(e) => setUpdates(e.target.checked)} />
                <span>Yes, send me updates via WhatsApp</span>
              </label>

              <Button type="submit" size="lg" className={s.submit}>
                Book a Free Consultation
              </Button>

              <p className={s.note}>Opens WhatsApp with your details prefilled. Nothing is sent until you press Send.</p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}