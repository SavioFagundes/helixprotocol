import { motion } from "framer-motion";
import { aboutHighlights, impactCards, profile } from "@/data/portfolioData";
import { SectionHeading } from "@/components/SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Sobre"
        title="Intersecção entre Data Science, Business Intelligence e Engenharia de Software."
        description="O posicionamento do portfólio agora reforça seu perfil de LinkedIn com foco em dados, software, analytics, cloud, governança e impacto mensurável."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-violet-100/50 dark:border-white/10 dark:bg-white/5 dark:shadow-none"
        >
          <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">{profile.summary}</p>
          <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-300">{profile.pitch}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {aboutHighlights.map((item) => (
              <div key={item} className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[2rem] border border-violet-200 bg-[linear-gradient(180deg,rgba(109,40,217,0.08),rgba(167,139,250,0.08))] p-8 dark:border-violet-400/20"
        >
          <p className="text-sm uppercase tracking-[0.35em] text-violet-500 dark:text-violet-300">Impacto Real</p>
          <h3 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">Resultados mensuráveis com tecnologia, dados e visão estratégica.</h3>
          <div className="mt-6 space-y-4">
            {impactCards.map((card) => (
              <div key={card.title} className="rounded-2xl bg-white/70 p-4 dark:bg-slate-950/30">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300">{card.title}</p>
                <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">{card.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
