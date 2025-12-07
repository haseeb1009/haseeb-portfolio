import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo & copyright */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>© {new Date().getFullYear()}</span>
            <span className="font-semibold gradient-text">Muhammad Haseeb</span>
            <span>• Built with</span>
            <Heart className="w-4 h-4 text-primary fill-primary" />
          </div>

          {/* Quick links */}
          <div className="flex items-center gap-6 text-sm">
            <a
              href="https://linkedin.com/in/haseeb1009"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/haseeb1009"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://stackoverflow.com/users/5200984/muhammad-haseeb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              StackOverflow
            </a>
            <a
              href="https://dev.to/haseeb1009"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              DEV.to
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
