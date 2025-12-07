import { ArrowDown, Github, Linkedin, Mail, FileText, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full gradient-bg opacity-20 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent opacity-15 blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/10 animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-primary/5 animate-pulse-slow" style={{ animationDelay: '-2s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 backdrop-blur-sm border border-border mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm text-muted-foreground">Available for opportunities</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 opacity-0 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <span className="block text-foreground">Muhammad</span>
            <span className="gradient-text">Haseeb</span>
          </h1>

          {/* Role */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            Senior Frontend Engineer
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed opacity-0 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            7+ years crafting performant, beautiful web experiences with 
            <span className="text-primary font-medium"> React</span>, 
            <span className="text-primary font-medium"> TypeScript</span>, and 
            <span className="text-primary font-medium"> Vue.js</span>. 
            Based in Berlin, Germany.
          </p>

          {/* Social links */}
          <div className="flex items-center justify-center gap-4 mb-12 opacity-0 animate-fade-in" style={{ animationDelay: '1s' }}>
            <a 
              href="https://linkedin.com/in/haseeb1009" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-secondary/80 backdrop-blur-sm border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a 
              href="https://github.com/haseeb1009" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-secondary/80 backdrop-blur-sm border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
              title="GitHub"
            >
              <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a 
              href="https://stackoverflow.com/users/5200984/muhammad-haseeb" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-secondary/80 backdrop-blur-sm border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
              title="StackOverflow"
            >
              <Code2 className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a 
              href="https://dev.to/haseeb1009" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-secondary/80 backdrop-blur-sm border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
              title="DEV.to"
            >
              <FileText className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a 
              href="mailto:haseeb.940@gmail.com"
              className="p-3 rounded-xl bg-secondary/80 backdrop-blur-sm border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
              title="Email"
            >
              <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in" style={{ animationDelay: '1.2s' }}>
            <Button 
              size="lg" 
              className="gradient-bg text-primary-foreground px-8 py-6 text-lg font-medium hover:opacity-90 transition-opacity glow"
              onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="px-8 py-6 text-lg font-medium border-border hover:border-primary/50 hover:bg-primary/5"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: '1.5s' }}>
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-sm">Scroll to explore</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
