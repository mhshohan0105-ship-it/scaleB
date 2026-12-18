import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "../contact-form";
import WhatsAppIcon from "../components/whatsapp-icon";
import { office } from "../site-data";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact/" },
  description: "Tell ScaleB about your digital product or custom software project.",
};

const whatsappLink = `${office.whatsappHref}?text=${encodeURIComponent("Hi ScaleB, I would like to talk about a project.")}`;

export default function ContactPage() {
  return (
    <main className="module-page contact-page">
      <section className="section-wrap contact-l">
        <div className="contact-welcome">
          <span className="contact-ring" aria-hidden="true"></span>
          <span className="contact-ring contact-ring-2" aria-hidden="true"></span>
          <p className="eyebrow">Contact / 05</p>
          <h1>Have an idea?<br /><span>Let&apos;s talk.</span></h1>
          <p className="contact-welcome-lead">Tell us what you are building. We reply within one business day with the right next step.</p>
          <div className="contact-actions">
            <a className="contact-action is-wa" href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <span className="contact-action-icon"><WhatsAppIcon size={22} /></span>
              <span><b>Chat on WhatsApp</b><small>Fastest reply</small></span>
              <ArrowUpRight size={18} />
            </a>
            <a className="contact-action" href={office.phoneHref}>
              <span className="contact-action-icon"><Phone size={18} /></span>
              <span><b>{office.phone}</b><small>Call us</small></span>
              <ArrowUpRight size={18} />
            </a>
            <a className="contact-action" href="mailto:info@scalebbd.com">
              <span className="contact-action-icon"><Mail size={18} /></span>
              <span><b>info@scalebbd.com</b><small>Email us</small></span>
              <ArrowUpRight size={18} />
            </a>
          </div>
          <address className="contact-address"><MapPin size={16} /><span><b>{office.name}</b>{office.address}</span></address>
        </div>
        <div className="x-glass contact-note">
          <h2>Or leave a quick note</h2>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
