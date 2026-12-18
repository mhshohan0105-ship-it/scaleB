import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageIntro from "../components/page-intro";
import { projects } from "../site-data";

export const metadata: Metadata = {
  title: "Work",
  alternates: { canonical: "/work/" },
  description: "Explore live launches and in house products from ScaleB.",
};

export default function WorkPage() {
  return (
    <main className="module-page work-page">
      <PageIntro eyebrow="Work / 02" title="Digital products made for real life." description="Live launches for our clients and the products we are building in house. Each one starts with a real world challenge and a clear point of view." />
      <section className="section-wrap work-showcase" aria-label="Projects">
        {projects.map((project, index) => {
          const [industry, kind] = project.type.split(" · ");
          const address = project.url ? new URL(project.url).hostname : `scalebbd.com${project.page ?? ""}`.replace(/\/$/, "");
          const href = project.url ?? project.page ?? "/contact";
          const external = Boolean(project.url);
          return (
            <article className={`work-show${index % 2 ? " is-flipped" : ""}`} key={project.title}>
              <div className="work-shot">
                <div className="work-browser">
                  <div className="work-browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>{address}</span></div>
                  {project.image && <Image src={project.image} alt={`${project.title} website`} width={1200} height={900} sizes="(max-width: 900px) 100vw, 640px" />}
                </div>
              </div>
              <div className="work-info">
                <span className="work-big" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className="work-pill">{project.type}</span>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <dl className="work-meta">
                  <div><dt>Type</dt><dd>{kind ?? project.category}</dd></div>
                  <div><dt>Industry</dt><dd>{industry}</dd></div>
                  <div><dt>Status</dt><dd>{project.status ?? "Live"}</dd></div>
                </dl>
                {external
                  ? <a className="button button-accent" href={href} target="_blank" rel="noopener noreferrer">Visit live site <ArrowUpRight size={17} /></a>
                  : <Link className="button button-accent" href={href}>See the product <ArrowUpRight size={17} /></Link>}
              </div>
            </article>
          );
        })}
      </section>
      <section className="module-cta section-wrap"><div><p className="eyebrow">Your project next?</p><h2>Let&apos;s build something real.</h2></div><Link className="button button-dark" href="/contact">Start a project <ArrowUpRight size={17} /></Link></section>
    </main>
  );
}
