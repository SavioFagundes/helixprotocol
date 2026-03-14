import { motion } from "framer-motion";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement, Tooltip } from "chart.js";
import { projects } from "@/data/portfolioData";
import { SectionHeading } from "@/components/SectionHeading";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

const maturityData = {
  labels: ["Integração", "Modelagem", "Governança", "Automação", "BI", "Escalabilidade"],
  datasets: [
    {
      label: "Maturidade técnica",
      data: [76, 81, 74, 87, 92, 79],
      borderColor: "#6D28D9",
      backgroundColor: "rgba(109, 40, 217, 0.12)",
      tension: 0.25,
      pointRadius: 0
    }
  ]
};

export function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Projetos"
        title="Experiências e cases posicionados com linguagem de impacto, tecnologia e negócio."
        description="Em vez de projetos genéricos, a seção agora reflete contextos próximos da sua trajetória: analytics, cloud, BI, automação, modernização e integração de sistemas."
      />
      <div className="mt-12 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/60 dark:border-white/10 dark:bg-white/5 dark:shadow-none"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">{project.summary}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-full bg-violet-100 px-3 py-1 text-sm text-violet-700 dark:bg-violet-500/10 dark:text-violet-200">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {project.details.map((detail) => (
                  <div key={detail} className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
                    {detail}
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[2rem] border border-violet-300/20 bg-slate-950 p-8 text-white shadow-glow"
        >
          <p className="text-sm uppercase tracking-[0.35em] text-violet-300">Perfil de Entrega</p>
          <h3 className="mt-4 text-2xl font-semibold">BI, ETL, automação, cloud e performance operacional</h3>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {[
              { label: "Power BI", value: "Avançado" },
              { label: "SQL / ETL", value: "Forte" },
              { label: "AWS / Data Lake", value: "Aplicado" },
              { label: "Python / ML", value: "Estratégico" }
            ].map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-2xl font-semibold">{metric.value}</p>
                <p className="mt-1 text-sm text-slate-300">{metric.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="mb-4 text-sm text-slate-300">Mapa de maturidade técnica</p>
            <div className="h-56">
              <Line
                data={maturityData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    x: { grid: { display: false }, ticks: { color: "#CBD5E1" } },
                    y: { grid: { color: "rgba(148, 163, 184, 0.18)" }, ticks: { color: "#CBD5E1" } }
                  }
                }}
              />
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
