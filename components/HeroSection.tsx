import { motion } from "framer-motion";
import { heroStats, keywordClusters, profile } from "@/data/portfolioData";
import { HeroChart } from "@/components/HeroChart";
import { TechBackground } from "@/components/TechBackground";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pb-16 pt-12 sm:pt-20">
      <TechBackground />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-semibold uppercase tracking-[0.45em] text-violet-200/90"
          >
            {profile.name}
          </motion.p>
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-3 inline-flex rounded-full border border-violet-300/20 bg-violet-400/10 px-4 py-1 text-sm text-violet-200"
          >
            {profile.role}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl"
          >
            Dados, software e inteligência analítica para decisões estratégicas, automação e escala.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-3xl text-lg leading-8 text-slate-300"
          >
            {profile.summary} {profile.pitch}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-5 max-w-3xl text-sm leading-7 text-violet-100/90"
          >
            {profile.headline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a href="#projects" className="rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
              Ver Projetos
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-violet-300 hover:bg-violet-500/10"
            >
              Contato
            </a>
          </motion.div>
          <div className="mt-8 flex flex-wrap gap-3">
            {keywordClusters.map((keyword) => (
              <span key={keyword} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-violet-100">
                {keyword}
              </span>
            ))}
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {heroStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur"
              >
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-300">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <HeroChart />
        </motion.div>
      </div>
    </section>
  );
}
