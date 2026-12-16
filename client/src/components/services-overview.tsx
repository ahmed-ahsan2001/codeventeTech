import { motion } from "framer-motion";
import { Link } from "wouter";
import { Code, Megaphone, TrendingUp, Palette, Sparkles, ArrowRight, ArrowUpRight, LayoutGrid, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/constants";
import { getServicePath } from "@/lib/service-seo";
import SectionHeader from "@/components/layout/section-header";
import FadeInSection from "@/components/animations/FadeInSection";
import NoiseOverlay from "@/components/effects/NoiseOverlay";
import ServiceIcon3D from "@/components/services/service-icon-3d";

const iconMap = {
  code: Code,
  sparkles: Sparkles,
  megaphone: Megaphone,
  "trending-up": TrendingUp,
  palette: Palette,
  "layout-grid": LayoutGrid,
  users: Users,
};

export default function ServicesOverview() {
  return (
    <section className="relative section-padding section-dark overflow-hidden">
      <NoiseOverlay opacity={0.025} />

      <div className="section-container relative z-10">
        <FadeInSection direction="up">
          <SectionHeader
            eyebrow="Services"
            title="End-to-End Product & Operations Engineering"
            align="center"
            compact
          />
          <div className="max-w-2xl mx-auto text-center -mt-2 md:-mt-3 mb-10 md:mb-12">
            <p className="text-base md:text-lg text-slate-600 leading-relaxed">
              One team for{" "}
              <span className="text-slate-900 font-medium">AI and custom software</span>,{" "}
              <span className="text-slate-900 font-medium">web and mobile products</span>, and{" "}
              <span className="text-slate-900 font-medium">ERP and CRM deployment</span> — from first workshop
              to go-live support.
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {["Discovery → build → launch", "Karachi HQ · remote delivery", "No vendor handoffs"].map(
                (line) => (
                  <li
                    key={line}
                    className="text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-full px-3.5 py-1.5 shadow-sm"
                  >
                    {line}
                  </li>
                ),
              )}
            </ul>
            <p className="mt-5 text-sm text-slate-600">
              Comparing platforms?{" "}
              <Link href="/erp-software-pakistan" className="text-electric font-medium hover:underline">
                ERP solutions in Pakistan
              </Link>{" "}
              — accounting software, ERPNext, Tally, and Odoo.{" "}
              <Link href="/shopify-development-company" className="text-electric font-medium hover:underline">
                Shopify development company
              </Link>{" "}
              for Pakistani e-commerce.
            </p>
          </div>
        </FadeInSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <FadeInSection key={service.id} delay={index * 0.07} direction="up">
                <Link href={getServicePath(service.id)}>
                  <motion.div
                    className={`card-holographic p-7 h-full group cursor-pointer`}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-start justify-between mb-5">
                      <ServiceIcon3D icon={Icon} color={service.color} />
                      <span className="text-[10px] font-mono text-slate-600 tracking-wider">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-electric transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">{service.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {service.features.slice(0, 2).map((f) => (
                        <span key={f} className="text-[10px] px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                          {f}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-electric group-hover:gap-2.5 transition-all">
                      Learn more <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </motion.div>
                </Link>
              </FadeInSection>
            );
          })}
        </div>

        <FadeInSection delay={0.4} direction="up" className="text-center mt-12">
          <Link href="/services">
            <Button className="btn-outline-light rounded-xl px-8 py-6 gap-2">
              Explore All Services
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </FadeInSection>
      </div>
    </section>
  );
}
