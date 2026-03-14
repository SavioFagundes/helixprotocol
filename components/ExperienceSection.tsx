import { motion } from "framer-motion";
import { experienceTimeline } from "@/data/portfolioData";
import { SectionHeading } from "@/components/SectionHeading";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Experiência"
        title="Narrativa profissional orientada a impacto, tecnologia e contexto de negócio."
        description="A timeline foi reescrita para refletir sua jornada entre desenvolvimento, analytics, BI, cloud, automação e projetos com efeito financeiro e operacional real."
      />
      <div className="mt-12 space-y-6">
        {experienceTimeline.map((item, index) => (
          <motion.div
            key={item.period}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60 md:grid-cols-[180px_1fr] dark:border-white/10 dark:bg-white/5 dark:shadow-none"
          >
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-500 dark:text-violet-300">{item.period}</div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
