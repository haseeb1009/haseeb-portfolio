import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Muhammad Haseeb | Senior Frontend Engineer</title>
        <meta
          name="description"
          content="Senior Frontend Engineer with 7+ years of experience in React, TypeScript, and Vue.js. Building performant, beautiful web experiences. Based in Berlin, Germany."
        />
        <meta name="keywords" content="Frontend Developer, React Developer, TypeScript, Vue.js, Web Developer, Berlin, Germany" />
        <meta property="og:title" content="Muhammad Haseeb | Senior Frontend Engineer" />
        <meta property="og:description" content="7+ years crafting performant, beautiful web experiences with React, TypeScript, and Vue.js." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://haseeb.dev" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground dark">
        <Navigation />
        <main>
          <Hero />
          <Experience />
          <Skills />
          <Projects />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
