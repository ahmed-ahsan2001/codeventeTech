import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ENTERPRISE_FEATURED_WORK } from "@/lib/homepage-enterprise-content";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio";
import { cvSectionHeaderMb } from "@/lib/enterprise-design";
import { EnterpriseContainer, EnterpriseEyebrow, EnterpriseSection } from "./enterprise-ui";

function projectImage(slug: string, fallback?: string) {
  if (fallback) return fallback;
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug)?.image ?? "";
}

export default function EnterpriseWork() {
  return (
    <EnterpriseSection className="bg-white">
      <EnterpriseContainer>
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between gap-4 ${cvSectionHeaderMb}`}>
          <div>
            <EnterpriseEyebrow>Our work</EnterpriseEyebrow>
            <h2 className="mt-2 text-2xl md:text-[1.75rem] lg:text-3xl font-bold text-cv-text tracking-tight">
              Real Solutions. Real Business Impact.
            </h2>
          </div>
          <Link href="/portfolio">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-cv-blue cursor-pointer shrink-0">
              View all projects
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4 lg:gap-5">
          {ENTERPRISE_FEATURED_WORK.map((project) => {
            const image =
              "image" in project && project.image ? project.image : projectImage(project.slug);
            return (
              <Link key={project.href} href={project.href} className="group block">
                <article className="rounded-xl overflow-hidden border border-slate-200/90 bg-white shadow-sm hover:shadow-md transition-all h-full flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-cv-blue mb-1">
                      {project.category}
                    </p>
                    <h3 className="text-lg font-bold text-cv-text mb-2">{project.title}</h3>
                    <p className="text-sm text-cv-muted leading-relaxed flex-1 mb-4">{project.description}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cv-blue group-hover:gap-2 transition-all">
                      Read case study
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </EnterpriseContainer>
    </EnterpriseSection>
  );
}