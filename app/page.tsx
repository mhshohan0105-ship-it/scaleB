import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import CostEstimator from "./components/cost-estimator";
import HomeDots from "./components/home-dots";
import ProcessStepper from "./components/process-stepper";
import ProjectCover from "./components/project-cover";
import ThreadScene from "./components/thread-scene";
import { faqs, office, projects, services } from "./site-data";

export const metadata: Metadata = {
  title: { absolute: "ScaleB | Software, Web & App Development Company in Dhaka" },
  alternates: { canonical: "/" },
};

function Tag({ n, label }: { n: string; label: string }) {
  return <div className="x-tag"><span>{n}</span><b></b><span>{label}</span></div>;
}

export default function Home() {
  return (
    <main className="x-home">
      <ThreadScene />
      <HomeDots />

      <section className="x-hero section-wrap" id="home">
        <div className="x-hero-copy">
          <p className="eyebrow pill hero-intro"><span className="status-dot"></span> Software studio · Banani, Dhaka</p>
          <h1><span className="hero-line"><span>Your One Stop</span></span><span className="hero-line"><span><span className="x-accent">Solutions.</span></span></span></h1>
          <p className="x-lead hero-intro">ScaleB designs and builds digital products for ambitious companies. One team from the first sketch to launch day.</p>
          <div className="hero-actions hero-intro">
            <Link className="button button-accent" href="/contact">Start a project <ArrowUpRight size={17} /></Link>
            <Link className="button button-ghost" href="#work">See our work</Link>
          </div>
        </div>
        <a className="x-cue" href="#services" aria-label="Scroll to explore">
          <span className="x-mouse"></span><span className="x-label">Scroll to explore</span><ArrowDown size={16} />
        </a>
      </section>

      <div className="x-gap"><p>Templates fit everyone a little. <span>We build what fits you.</span></p></div>

      <section className="section-wrap x-block" id="services">
        <div className="x-head">
          <div><Tag n="01" label="Services" /><h2>What we do</h2></div>
          <p>Pick one piece or hand us the whole thread. Every service is run by the same senior team.</p>
        </div>
        <div className="x-services">
          {services.map((service, index) => (
            <Link className="x-glass x-svc" href="/services" key={service.title}>
              <span className="x-num">0{index + 1}</span>
              <div><h3>{service.title.replace(" & ", " and ")}</h3><p>{service.description}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <div className="x-gap"><p>Real products. <span>Real customers.</span></p></div>

      <section className="section-wrap x-block" id="work">
        <div className="x-head">
          <div><Tag n="02" label="Selected work" /><h2>The work</h2></div>
          <Link className="button button-ghost" href="/work">All work <ArrowUpRight size={16} /></Link>
        </div>
        <div className="x-work">
          {projects.map((project) => (
            <Link className="x-glass x-wcard" href={project.url ?? project.page ?? "/work"} key={project.title} {...(project.url && { target: "_blank", rel: "noopener noreferrer" })}>
              <div className="x-wimg">
                {project.image
                  ? <Image src={project.image} alt={project.title} width={1200} height={900} sizes="(max-width: 1000px) 100vw, 400px" />
                  : <ProjectCover title={project.title} status={project.status} />}
              </div>
              <div className="x-wtxt">
                <span className="x-num">{project.type}</span>
                <h3>{project.title} <ArrowUpRight size={18} /></h3>
                <p>{project.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="x-gap"><p>From idea to launch, <span>in six clear steps.</span></p></div>

      <section className="section-wrap x-block" id="process">
        <div className="x-head">
          <div><Tag n="03" label="Process" /><h2>How we work</h2></div>
          <p>Click any step to see what happens and what you get.</p>
        </div>
        <ProcessStepper />
      </section>

      <div className="x-gap"><p>And something <span>we built for ourselves.</span></p></div>

      <section className="section-wrap x-block" id="insider">
        <div className="x-glass x-insider">
          <Image src="/work/insider-cover.jpg" alt="ScaleB Insider travel agency software" width={1200} height={889} sizes="(max-width: 1000px) 100vw, 640px" />
          <div>
            <Tag n="04" label="Our product" />
            <h2>ScaleB Insider</h2>
            <p className="x-lead">Travel agency management and accounting software. One set of books for tickets, visas, refunds and invoices.</p>
            <div className="x-specs"><div><span>Type</span>Web app</div><div><span>Trial</span>14 days</div><div><span>Reports</span>40+</div><div><span>From</span>৳1,500</div></div>
            <Link className="button button-light" href="/work/insider/">See the product <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section-wrap x-block" id="estimate">
        <div className="x-head">
          <div><Tag n="05" label="Cost estimator" /><h2>Estimate your project in <span className="x-accent">60 seconds.</span></h2></div>
        </div>
        <CostEstimator />
      </section>

      <section className="section-wrap x-block faq-section">
        <div className="x-head"><div><Tag n="06" label="FAQ" /><h2>Questions, <span className="x-accent">answered.</span></h2></div></div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details className="faq-item" key={faq.question} open={index === 0}>
              <summary>{faq.question}<Plus size={18} /></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section-wrap x-final" id="start">
        <p className="eyebrow pill"><span className="status-dot"></span> Open for new projects</p>
        <h2>Let&apos;s build what&apos;s <span className="x-accent">next.</span></h2>
        <p className="x-lead">Tell us about your idea. We reply within one business day with a clear plan, timeline and estimate.</p>
        <div className="hero-actions">
          <Link className="button button-accent" href="/contact">Start a project <ArrowUpRight size={17} /></Link>
          <a className="button button-ghost" href={office.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {office.phone}</a>
        </div>
      </section>
    </main>
  );
}
