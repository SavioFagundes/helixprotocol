import { motion } from "framer-motion";
import { architectureSteps } from "@/data/portfolioData";
import { SectionHeading } from "@/components/SectionHeading";

export function ArchitectureSection() {
  return (
    <section id="architecture" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Arquitetura"
        title="Uma arquitetura moderna de dados alinhada ao seu perfil técnico."
        description="A estrutura enfatiza integração, cloud, governança, analytics e apoio à decisão, refletindo a combinação de software engineering e data expertise do seu currículo."
      />
      <div className="mt-12 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:shadow-none">
        <div className="grid gap-6 lg:grid-cols-5">
          {architectureSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-slate-900/60"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-violet-500 text-sm font-semibold text-white">
                {index + 1}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{step.text}</p>
              {index < architectureSteps.length - 1 ? (
                <div className="absolute -right-4 top-1/2 hidden h-px w-8 bg-violet-300 lg:block" />
              ) : null}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
