import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, BarChart3, Boxes, Check, CreditCard, FileSpreadsheet, HeartHandshake, Languages, MessageCircle, Plus, ShoppingCart, Truck, UserCog, Wallet, X } from "lucide-react";
import SectionHeading from "../../components/section-heading";
import { office } from "../../site-data";
import DemoForm from "../insider/demo-form";

const description = "ScaleB Pharma is pharmacy management software for Bangladesh. Sales, stock, expiry, dues and accounts in one simple app, in Bangla or English.";

export const metadata: Metadata = {
  title: { absolute: "ScaleB Pharma | Pharmacy Management Software for Bangladesh" },
  description,
  alternates: { canonical: "/work/pharma/" },
};

const before = [
  "Sales written in a khata and stock counted by hand",
  "Expired medicine found only when a customer complains",
  "Customer dues kept in memory or on loose paper",
  "No clear profit until the month is over",
];

const after = [
  "Every sale, purchase and return in one place",
  "Expiry alerts long before a batch runs out of date",
  "Each customer's due and payments on one screen",
  "Profit and loss ready any day you ask",
];

const features = [
  { Icon: ShoppingCart, title: "Fast point of sale", text: "Search by brand or generic, scan a barcode and finish a sale in seconds with keyboard shortcuts." },
  { Icon: CreditCard, title: "Cash, bKash, Nagad, card or due", text: "Take any payment method or put the amount on the customer's due and collect it later." },
  { Icon: Boxes, title: "Batches and expiry", text: "Stock is kept batch by batch, so the batch that expires first is sold first and nothing goes to waste." },
  { Icon: Truck, title: "Purchases and suppliers", text: "Requisitions, purchase orders, stock receiving, supplier dues and purchase returns." },
  { Icon: HeartHandshake, title: "Customers and loyalty", text: "Due collection, loyalty points and member levels that bring customers back." },
  { Icon: Wallet, title: "Accounts and cash", text: "Income, expenses, fund transfers, a day book and shift wise drawer cash." },
  { Icon: BarChart3, title: "Clear reports", text: "Profit and loss, money by payment method, top medicines, stock value and dues." },
  { Icon: UserCog, title: "Staff roles", text: "Owner, manager, cashier and purchaser each see only what they need." },
  { Icon: FileSpreadsheet, title: "26,000+ medicines ready", text: "A full list of Bangladesh medicines comes loaded. Import your own list from Excel or CSV." },
  { Icon: Languages, title: "Bangla or English", text: "Switch the whole app between Bangla and English with one tap." },
];

const screens = [
  { src: "/work/pharma/pos-2.jpg", title: "Point of sale", text: "Cart, customer loyalty and five ways to pay." },
  { src: "/work/pharma/customers-2.jpg", title: "Customers and due", text: "Collect dues and see each customer's points and history." },
  { src: "/work/pharma/inventory-2.jpg", title: "Inventory", text: "Batch wise stock with expiry dates and stock value." },
  { src: "/work/pharma/reports-2.jpg", title: "Reports", text: "Profit and loss and money received by method." },
];

const plans = [
  { label: "Monthly", title: "৳2,000", unit: "per month", text: "Everything in ScaleB Pharma for one pharmacy.", points: ["One branch included", "All features and reports", "Bangla and English", "Pay month by month"] },
  { label: "Best value", title: "৳20,000", unit: "per year", text: "The same plan paid yearly. You save ৳4,000.", points: ["One branch included", "All features and reports", "Two months free compared to monthly", "Pay once a year"], featured: true },
  { label: "More branches", title: "+৳500", unit: "per branch, per month", text: "Add as many branches as you run. Each one gets its own stock and sales.", points: ["Stock and sales for each branch", "Reports per branch and in total", "One owner login for all", "Add a branch any time"] },
];

const questions = [
  { question: "Who is ScaleB Pharma for?", answer: "Retail pharmacies and pharmacy chains in Bangladesh that want sales, stock, expiry and accounts in one place." },
  { question: "Do I need to install anything?", answer: "No. It is a web app that runs in your browser on a computer, tablet or phone." },
  { question: "Do I have to type in all my medicines?", answer: "No. More than 26,000 Bangladesh medicines are already loaded. You can also import your own list from Excel or CSV." },
  { question: "How much does it cost?", answer: "৳2,000 a month or ৳20,000 a year for one branch. Each extra branch adds ৳500 a month." },
  { question: "Can my staff use it with limited access?", answer: "Yes. Owner, manager, cashier and purchaser roles decide what each person can see and do." },
  { question: "Can I see it before deciding?", answer: "Yes. Open the live demo, no sign up needed. It has sample data and resets every night. You can also send the form below and we will walk you through it." },
];

const demoLink = "https://pharma-demo.scalebbd.com/";

const whatsappLink = `${office.whatsappHref}?text=${encodeURIComponent("Hi ScaleB, I would like a demo of ScaleB Pharma.")}`;

export default function PharmaPage() {
  return (
    <main className="module-page pharma-page">
      <section className="module-hero section-wrap">
        <div className="pharma-logo hero-intro">
          <Image className="theme-dark-only" src="/work/scaleb-pharma-logo-light-ink.png" alt="ScaleB Pharma" width={632} height={404} priority />
          <Image className="theme-light-only" src="/work/scaleb-pharma-logo-dark-ink.png" alt="ScaleB Pharma" width={632} height={404} />
        </div>
        <h1><span className="hero-line"><span>Run your pharmacy from one screen.</span></span></h1>
        <p className="module-description hero-intro">{description}</p>
        <div className="hero-actions insider-actions hero-intro">
          <a className="button button-accent" href="#demo">Book a demo <ArrowUpRight size={17} /></a>
          <a className="button button-ghost" href={demoLink} target="_blank" rel="noopener noreferrer">Try the demo <ArrowUpRight size={17} /></a>
          <a className="button button-ghost" href="#pricing">See pricing</a>
        </div>
      </section>

      <section className="section-wrap pharma-hero-shot">
        <Image src="/work/pharma/dashboard-2.jpg" alt="ScaleB Pharma dashboard with sales, profit, dues, expiring medicines and top sellers" width={1600} height={1000} priority sizes="(max-width: 1200px) 100vw, 1200px" />
      </section>

      <section className="section-wrap home-section">
        <SectionHeading center eyebrow="Why ScaleB Pharma" title="Your pharmacy should not run on" accent="a khata." text="Most pharmacies still track sales, stock and dues on paper. ScaleB Pharma puts it all in one system." />
        <div className="model-grid insider-compare">
          <article className="model-card">
            <span className="model-label">Khata and Excel</span>
            <h3>Today</h3>
            <ul>{before.map((item) => <li key={item}><X className="insider-x" size={15} /> {item}</li>)}</ul>
          </article>
          <article className="model-card model-card-featured">
            <span className="model-label">ScaleB Pharma</span>
            <h3>One system</h3>
            <ul>{after.map((item) => <li key={item}><Check size={15} /> {item}</li>)}</ul>
          </article>
        </div>
      </section>

      <section className="section-wrap home-section" id="features">
        <SectionHeading center eyebrow="What it does" title="Built for how pharmacies" accent="really work." />
        <div className="service-grid pharma-features">
          {features.map(({ Icon, title, text }, index) => (
            <article className="service-card" key={title} style={{ "--i": index } as CSSProperties}>
              <div className="service-card-top">
                <span className="service-icon"><Icon size={26} strokeWidth={1.7} /></span>
                <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap home-section">
        <SectionHeading center eyebrow="Screenshots" title="A look" accent="inside." text="These screens show sample data, not a real pharmacy." />
        <div className="insider-shots">
          {screens.map((screen) => (
            <figure className="insider-shot" key={screen.src}>
              <Image src={screen.src} alt={`ScaleB Pharma: ${screen.title}`} width={1600} height={1000} sizes="(max-width: 720px) 100vw, 600px" />
              <figcaption><strong>{screen.title}</strong> {screen.text}</figcaption>
            </figure>
          ))}
        </div>
        <figure className="insider-shot pharma-wide-shot">
          <Image src="/work/pharma/medicines-2.jpg" alt="ScaleB Pharma medicine list with generics, prices and stock" width={1600} height={1000} sizes="(max-width: 1200px) 100vw, 1200px" />
          <figcaption><strong>26,000+ medicines</strong> Brand, generic, company and price for medicines sold in Bangladesh, ready on day one.</figcaption>
        </figure>
      </section>

      <section className="section-wrap home-section" id="pricing">
        <SectionHeading center eyebrow="Pricing" title="Simple pricing," accent="no surprises." text="One price for one pharmacy. Add branches only when you need them." />
        <div className="model-grid pharma-pricing">
          {plans.map((plan) => (
            <article className={`model-card${plan.featured ? " model-card-featured" : ""}`} key={plan.label}>
              <span className="model-label">{plan.label}</span>
              <h3>{plan.title} <small>{plan.unit}</small></h3>
              <p>{plan.text}</p>
              <ul>{plan.points.map((point) => <li key={point}><Check size={15} /> {point}</li>)}</ul>
              <a className={`button ${plan.featured ? "button-accent" : "button-ghost"}`} href="#demo">Book a demo <ArrowUpRight size={16} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap home-section faq-section">
        <SectionHeading center eyebrow="FAQ" title="Questions," accent="answered." />
        <div className="faq-list">
          {questions.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary>{item.question}<Plus size={18} /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact section-wrap home-section" id="demo">
        <div className="contact-copy">
          <p className="eyebrow">Book a demo</p>
          <h2>See it with <span>your own pharmacy.</span></h2>
          <p>Tell us a little about your pharmacy. We will call you and walk you through ScaleB Pharma in person.</p>
          <div className="hero-actions">
            <a className="button button-accent" href={demoLink} rel="noopener noreferrer" target="_blank">Try the demo <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href={whatsappLink} rel="noopener noreferrer" target="_blank"><MessageCircle size={17} /> Chat on WhatsApp</a>
          </div>
        </div>
        <DemoForm product="ScaleB Pharma" businessLabel="Pharmacy name" toolPlaceholder="Khata, Excel, other software..." />
      </section>
    </main>
  );
}
