import { motion } from "framer-motion";
import { certifications } from "@/data/portfolioData";
import { SectionHeading } from "@/components/SectionHeading";

export function CertificationsSection() {
  return (
    <section id="certifications" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Certificações"
        title="Credenciais conectadas diretamente ao LinkedIn."
        description="Cada card agora abre a credencial correspondente, reforçando prova social e validação pública do seu repertório em dados, BI, engenharia, cloud e IA."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {certifications.map((cert, index) => (
          <motion.a
            key={cert.title}
            href={cert.href}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
            className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60 transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-violet-200/60 dark:border-white/10 dark:bg-white/5 dark:shadow-none dark:hover:border-violet-400/30"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500 text-lg font-semibold text-white">
                {String(index + 1).padStart(2, "0")}
              </div>
              <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-700 dark:border-violet-400/20 dark:bg-violet-500/10 dark:text-violet-200">
                {cert.area}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold leading-7 text-slate-900 dark:text-white">{cert.title}</h3>
            <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">{cert.issuer}</p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 transition group-hover:text-violet-500 dark:text-violet-300">
              Ver credencial
              <span aria-hidden="true">↗</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
