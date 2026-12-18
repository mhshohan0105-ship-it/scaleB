import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageIntro from "../components/page-intro";
import ServiceOrbit from "../components/service-orbit";
import { serviceIcons } from "../components/service-icons";
import { serviceDetails, services } from "../site-data";

export const metadata: Metadata = {
  title: "Services",
  alternates: { canonical: "/services/" },
  description: "Custom software, product strategy, web and mobile apps, cloud, applied AI, quality engineering, digital marketing and content creation from ScaleB.",
};

export default function ServicesPage() {
  return (
    <main className="module-page svc-page">
      <PageIntro eyebrow="Services / 01" title="Good ideas deserve great execution." description="One senior, collaborative team for strategy, design, software engineering, marketing and the content that helps you grow after launch." />
      <section className="section-wrap svc-orbit-block">
        <div className="x-head">
          <div><p className="eyebrow">Eight services, one team</p><h2>Pick a planet</h2></div>
          <p>Every service orbits one senior team. Choose one to see what it covers, or scroll down to read about all eight.</p>
        </div>
        <ServiceOrbit linkBase="" />
      </section>

      <section className="section-wrap svc-details" aria-label="Service details">
        {services.map((service, index) => {
          const detail = serviceDetails[index];
          const Icon = serviceIcons[index];
          if (!detail || !Icon) return null;
          return (
            <article className="svc-detail" id={detail.slug} key={detail.slug}>
              <div className="svc-detail-main">
                <span className="svc-detail-num">{String(index + 1).padStart(2, "0")}</span>
                <span className="svc-detail-icon"><Icon size={28} strokeWidth={1.6} /></span>
                <h2>{service.title.replace(" & ", " and ")}</h2>
                <p className="svc-detail-lead">{service.description}</p>
                <p>{detail.summary}</p>
                <div className="svc-detail-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <div className="x-glass svc-detail-card">
                <div>
                  <p className="x-num">What we do</p>
                  <ul>{detail.includes.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>
                </div>
                <div>
                  <p className="x-num">What you get</p>
                  <ul className="svc-detail-gets">{detail.outcomes.map((item) => <li key={item}><ArrowUpRight size={16} />{item}</li>)}</ul>
                </div>
                <Link className="button button-accent" href="/contact">Talk about {service.title.replace(" & ", " and ").toLowerCase()} <ArrowUpRight size={16} /></Link>
              </div>
            </article>
          );
        })}
      </section>
      <section className="module-cta section-wrap"><div><p className="eyebrow">Have a challenge in mind?</p><h2>Let&apos;s find the right way forward.</h2></div><Link className="button button-dark" href="/contact">Talk with our team <ArrowUpRight size={17} /></Link></section>
    </main>
  );
}