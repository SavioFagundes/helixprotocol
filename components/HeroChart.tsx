import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip
} from "chart.js";
import { Doughnut, Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Filler, Tooltip, Legend);

const lineData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Pipeline efficiency",
      data: [45, 58, 62, 74, 81, 92],
      fill: true,
      borderColor: "#A78BFA",
      backgroundColor: "rgba(167, 139, 250, 0.14)",
      tension: 0.35,
      pointRadius: 0
    }
  ]
};

const doughnutData = {
  labels: ["ETL", "ML", "BI"],
  datasets: [
    {
      data: [42, 33, 25],
      borderWidth: 0,
      backgroundColor: ["#6D28D9", "#A78BFA", "#C4B5FD"]
    }
  ]
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      enabled: true
    }
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: "#CBD5E1" }
    },
    y: {
      grid: { color: "rgba(148, 163, 184, 0.15)" },
      ticks: { color: "#CBD5E1" }
    }
  }
};

export function HeroChart() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.8fr_1fr]">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-glow backdrop-blur">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-white">Performance Analítica</p>
            <p className="text-xs text-slate-400">Indicadores de pipelines, BI, cloud e dados</p>
          </div>
          <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">+impacto</span>
        </div>
        <div className="h-64">
          <Line data={lineData} options={options} />
        </div>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-glow backdrop-blur">
        <p className="text-sm font-medium text-white">Mix de Especialidades</p>
        <div className="mx-auto mt-5 h-48 w-48">
          <Doughnut
            data={doughnutData}
            options={{
              responsive: true,
              cutout: "72%",
              plugins: { legend: { display: false } }
            }}
          />
        </div>
        <div className="mt-4 space-y-2 text-xs text-slate-300">
          <div className="flex items-center justify-between">
            <span>ETL & Integração</span>
            <span>42%</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Machine Learning</span>
            <span>33%</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Business Intelligence</span>
            <span>25%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
