import { motion } from "framer-motion";
import { featuredCapabilities, stackGroups } from "@/data/portfolioData";
import { SectionHeading } from "@/components/SectionHeading";

export function StackSection() {
  return (
    <section id="stack" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Especialidades"
        title="Palavras-chave e stack distribuídas de forma estratégica no portfólio."
        description="A seção foi reestruturada para refletir seu posicionamento no LinkedIn, reforçando termos com alto valor para recrutadores, ATS e oportunidades em dados."
      />
      <div className="mt-12 grid gap-6 xl:grid-cols-[1fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[2rem] border border-violet-300/20 bg-slate-950 p-8 text-white shadow-glow"
        >
          <p className="text-sm uppercase tracking-[0.35em] text-violet-300">Posicionamento</p>
          <h3 className="mt-4 text-3xl font-semibold">Dados, BI, Machine Learning, Cloud e Engenharia</h3>
          <p className="mt-4 text-slate-300">
            Seu portfólio agora comunica claramente atuação em Data Science, Data Analytics, Business Intelligence,
            Engenharia de Dados, Cloud AWS, ETL, Big Data, Data Governance, APIs REST e Arquitetura de Sistemas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {featuredCapabilities.map((item) => (
              <span key={item} className="rounded-full border border-violet-300/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-100">
                {item}
              </span>
            ))}
          </div>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2">
          {stackGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true, amount: 0.2 }}
              className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50 transition hover:-translate-y-1 hover:shadow-violet-200/60 dark:border-white/10 dark:bg-white/5 dark:shadow-none"
            >
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700 transition group-hover:bg-violet-100 group-hover:text-violet-700 dark:bg-slate-900/60 dark:text-slate-300 dark:group-hover:bg-violet-500/10 dark:group-hover:text-violet-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
