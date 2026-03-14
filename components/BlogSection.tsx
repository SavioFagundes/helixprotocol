import { motion } from "framer-motion";
import { blogPosts } from "@/data/portfolioData";
import { SectionHeading } from "@/components/SectionHeading";

export function BlogSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Conteúdo"
        title="Temas técnicos que ampliam sua autoridade em dados e engenharia."
        description="A antiga seção de blog foi reposicionada como vitrine de autoridade, com temas diretamente conectados às palavras-chave do seu perfil."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {blogPosts.map((post, index) => (
          <motion.article
            key={post.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60 dark:border-white/10 dark:bg-white/5 dark:shadow-none"
          >
            <span className="inline-flex rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-violet-700 dark:bg-violet-500/10 dark:text-violet-200">
              {post.category}
            </span>
            <h3 className="mt-5 text-2xl font-semibold text-slate-900 dark:text-white">{post.title}</h3>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{post.excerpt}</p>
            <a href="#contact" className="mt-6 inline-flex text-sm font-semibold text-violet-600 transition hover:text-violet-500 dark:text-violet-300">
              Falar sobre este tema
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
