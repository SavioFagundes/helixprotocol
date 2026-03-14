import { motion } from "framer-motion";
import { contactLinks, profile } from "@/data/portfolioData";

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
      <div className="rounded-[2rem] border border-violet-300/20 bg-[linear-gradient(135deg,#10071f_0%,#1E1B4B_40%,#6D28D9_100%)] p-8 text-white shadow-glow sm:p-12">
        <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-violet-100">
          Contato
        </span>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Vamos conectar tecnologia, dados e visão estratégica em projetos de alto impacto.
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-violet-100/90">
          {profile.name} atua na intersecção entre Data Science, Business Intelligence e Engenharia de Software, com foco
          em soluções escaláveis para analytics, automação, cloud e modernização digital.
        </p>
        <p className="mt-4 text-sm uppercase tracking-[0.3em] text-violet-200/80">{profile.location}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          {contactLinks.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              {item.label}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
