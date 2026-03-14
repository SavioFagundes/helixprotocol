import { motion } from "framer-motion";
import { navLinks } from "@/data/portfolioData";

type NavbarProps = {
  onToggleTheme: () => void;
  themeLabel: string;
};

export function Navbar({ onToggleTheme, themeLabel }: NavbarProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-900 dark:text-white">
          Data Portfolio
        </a>
        <nav className="hidden gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-600 transition hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={onToggleTheme}
          className="rounded-full border border-violet-400/30 bg-violet-500/5 px-4 py-2 text-sm text-slate-900 transition hover:border-violet-300 hover:bg-violet-500/10 dark:text-white"
        >
          {themeLabel}
        </button>
      </div>
    </motion.header>
  );
}
