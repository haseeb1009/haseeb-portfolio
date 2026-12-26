import { Mail, MapPin, Send, Linkedin, Github, FileText, Code2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";

const CONTACT_ENDPOINT =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ??
  (import.meta.env.PROD ? "/api/contact" : undefined);

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <section id="contact" tabIndex={-1} className="focus:outline-none py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Let's Connect
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have a project in mind or just want to chat? I'd love to hear from you.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
            
            <div className="space-y-6 mb-10">
              <a 
                href="mailto:haseeb.940@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                    haseeb.940@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium text-foreground">Berlin, Germany</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Me</h4>
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com/in/haseeb1009"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all group"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
                <a
                  href="https://github.com/haseeb1009"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all group"
                  title="GitHub"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
                <a
                  href="https://stackoverflow.com/users/5200984/muhammad-haseeb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all group"
                  title="StackOverflow"
                  aria-label="StackOverflow"
                >
                  <Code2 className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
                <a
                  href="https://dev.to/haseeb1009"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all group"
                  title="DEV.to"
                  aria-label="DEV.to"
                >
                  <FileText className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="p-8 rounded-2xl bg-card border border-border card-shadow">
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
            
            <form 
              className="space-y-5"
              onSubmit={async (e) => {
                e.preventDefault();
                if (isSubmitting) return;

                // React clears e.currentTarget after the handler yields, so keep a reference.
                const form = e.currentTarget;
                const formData = new FormData(form);
                const name = String(formData.get("name") ?? "").trim();
                const email = String(formData.get("email") ?? "").trim();
                const message = String(formData.get("message") ?? "").trim();
                const company = String(formData.get("company") ?? "").trim(); // honeypot

                if (!CONTACT_ENDPOINT) {
                  toast({
                    title: "Contact form not configured",
                    description:
                      "For local dev, set VITE_CONTACT_ENDPOINT (e.g. Formspree). On Vercel, configure the server env vars so /api/contact can send email.",
                    variant: "destructive",
                  });
                  return;
                }

                try {
                  setIsSubmitting(true);

                  const res = await fetch(CONTACT_ENDPOINT, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      Accept: "application/json",
                    },
                    body: JSON.stringify({ name, email, message, company }),
                  });

                  if (!res.ok) {
                    throw new Error(
                      res.status === 429
                        ? "Too many messages. Please try again in a few minutes."
                        : "Please try again in a moment, or email me directly.",
                    );
                  }

                  toast({
                    title: "Message sent",
                    description: "Thanks — I’ll get back to you soon.",
                  });
                  form.reset();
                } catch (err) {
                  toast({
                    title: "Message failed to send",
                    description:
                      err instanceof Error ? err.message : "Please try again in a moment.",
                    variant: "destructive",
                  });
                } finally {
                  setIsSubmitting(false);
                }
              }}
            >
              <div>
                {/* Honeypot (anti-spam). Humans won't see/fill this. */}
                <input
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="John Doe"
                  maxLength={100}
                  className="h-11 md:h-10 bg-secondary/50 border-input focus:border-primary"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="john@example.com"
                  maxLength={254}
                  className="h-11 md:h-10 bg-secondary/50 border-input focus:border-primary"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  maxLength={5000}
                  className="text-base md:text-sm bg-secondary/50 border-input focus:border-primary resize-none"
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full gradient-bg text-primary-foreground hover:opacity-90 transition-opacity glow"
                disabled={isSubmitting}
              >
                <Send className="w-4 h-4 mr-2" />
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
