import Head from "next/head";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { StackSection } from "@/components/StackSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { BlogSection } from "@/components/BlogSection";
import { ContactSection } from "@/components/ContactSection";
import { contactLinks, profile, seoKeywords } from "@/data/portfolioData";
import { useTheme } from "@/hooks/useTheme";

const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: "https://portfolio.example.com",
  sameAs: contactLinks.map((item) => item.href).filter((item) => item.startsWith("http")),
  knowsAbout: seoKeywords
};

export default function HomePage() {
  const { theme, toggleTheme, ready } = useTheme();

  return (
    <>
      <Head>
        <title>{`${profile.name} | Data Science, BI, ETL e Engenharia de Dados`}</title>
        <meta
          name="description"
          content="Portfólio de Sávio Fagundes com foco em Data Science, Business Intelligence, Python, SQL, Power BI, Machine Learning, ETL, AWS, Apache Spark e Engenharia de Dados."
        />
        <meta name="keywords" content={seoKeywords.join(", ")} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={`${profile.name} | Portfólio de Dados, BI e Engenharia`} />
        <meta
          property="og:description"
          content="Portfólio profissional com foco em analytics, BI, ETL, cloud AWS, Machine Learning, Data Governance e modernização digital orientada a resultados."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <div className={ready && theme === "light" ? "bg-slate-50 text-slate-900" : "dark bg-slate-950 text-white"}>
        <Navbar onToggleTheme={toggleTheme} themeLabel={theme === "dark" ? "Light Mode" : "Dark Mode"} />
        <main>
          <HeroSection />
          <AboutSection />
          <StackSection />
          <ProjectsSection />
          <ArchitectureSection />
          <ExperienceSection />
          <CertificationsSection />
          <BlogSection />
          <ContactSection />
        </main>
      </div>
    </>
  );
}
