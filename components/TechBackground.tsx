import { motion } from "framer-motion";

const nodes = [
  { id: 1, x: "8%", y: "16%", size: "h-2.5 w-2.5", delay: 0.1 },
  { id: 2, x: "28%", y: "32%", size: "h-3 w-3", delay: 0.5 },
  { id: 3, x: "47%", y: "18%", size: "h-2 w-2", delay: 0.8 },
  { id: 4, x: "68%", y: "38%", size: "h-3 w-3", delay: 0.3 },
  { id: 5, x: "84%", y: "24%", size: "h-2.5 w-2.5", delay: 1.1 },
  { id: 6, x: "18%", y: "62%", size: "h-2.5 w-2.5", delay: 0.6 },
  { id: 7, x: "42%", y: "72%", size: "h-3 w-3", delay: 1.4 },
  { id: 8, x: "71%", y: "66%", size: "h-2 w-2", delay: 0.9 },
  { id: 9, x: "90%", y: "78%", size: "h-2.5 w-2.5", delay: 1.7 }
];

const paths = [
  "M 120 80 C 220 120, 310 120, 420 90 S 650 110, 760 170",
  "M 80 250 C 170 210, 260 210, 340 250 S 560 320, 700 270",
  "M 180 430 C 300 380, 420 410, 520 450 S 740 480, 860 430",
  "M 350 40 C 430 110, 520 160, 650 190 S 820 260, 950 220"
];

export function TechBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(109,40,217,0.10),transparent_24%),radial-gradient(circle_at_85%_18%,rgba(167,139,250,0.12),transparent_22%),radial-gradient(circle_at_35%_80%,rgba(139,92,246,0.10),transparent_24%),linear-gradient(180deg,rgba(248,250,252,0.98)_0%,rgba(241,245,249,0.95)_100%)] dark:bg-[radial-gradient(circle_at_15%_20%,rgba(109,40,217,0.26),transparent_24%),radial-gradient(circle_at_85%_18%,rgba(167,139,250,0.18),transparent_22%),radial-gradient(circle_at_35%_80%,rgba(139,92,246,0.18),transparent_24%),linear-gradient(180deg,rgba(15,11,45,0.95)_0%,rgba(2,6,23,1)_100%)]" />
      <div className="absolute inset-0 bg-hero-grid bg-[size:54px_54px] opacity-[0.07] dark:opacity-[0.14]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(109,40,217,0.06),transparent_55%)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_55%)]" />

      <svg
        viewBox="0 0 1000 560"
        className="absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 opacity-50 dark:opacity-70"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(167,139,250,0)" />
            <stop offset="50%" stopColor="rgba(167,139,250,0.9)" />
            <stop offset="100%" stopColor="rgba(109,40,217,0)" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {paths.map((path, index) => (
          <g key={path}>
            <path d={path} stroke="rgba(99,102,241,0.16)" strokeWidth="1" fill="none" />
            <motion.path
              d={path}
              stroke="url(#lineGradient)"
              strokeWidth="2"
              fill="none"
              filter="url(#glow)"
              strokeLinecap="round"
              initial={{ pathLength: 0.1, pathOffset: 1 }}
              animate={{ pathLength: [0.12, 0.32, 0.12], pathOffset: [1, 0.25, 0] }}
              transition={{
                duration: 6 + index,
                repeat: Infinity,
                ease: "linear",
                delay: index * 0.7
              }}
            />
          </g>
        ))}
      </svg>

      {nodes.map((node) => (
        <motion.span
          key={node.id}
          className={`absolute rounded-full bg-violet-400 shadow-[0_0_18px_rgba(109,40,217,0.45)] dark:bg-violet-300 dark:shadow-[0_0_22px_rgba(167,139,250,0.85)] ${node.size}`}
          style={{ left: node.x, top: node.y }}
          animate={{ scale: [1, 1.8, 1], opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 3.2, repeat: Infinity, delay: node.delay, ease: "easeInOut" }}
        />
      ))}

      <motion.div
        className="absolute inset-y-0 left-[-20%] w-[40%] bg-[linear-gradient(90deg,transparent,rgba(109,40,217,0.08),transparent)] blur-2xl dark:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)]"
        animate={{ x: ["0%", "220%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
