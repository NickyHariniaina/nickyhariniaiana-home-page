import { Github, Linkedin, Twitter, Mail, Send, LucidePhone } from "lucide-react";

const socials = [
  { name: "GitHub", icon: Github, url: "https://github.com/ferrissuhi" },
  { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/ferrissusshi/" },
  { name: "Twitter", icon: Twitter, url: "https://x.com/ferrissushi" },
  { name: "Email", icon: Mail, url: "mailto:ferrissushi@gmail.com" },
{ name: "Phone", icon: LucidePhone, url: "tel:+261381584053" },
];

const FooterSection = () => {
  return (
    <footer id="contact" className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12 bg-card border-t border-border">
      <div className="max-w-3xl mx-auto text-center">
        {/* CTA */}
        <div className="mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-card-foreground">
            Let's Build Something Together
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto mb-6 sm:mb-8 px-4">
            I'm always open to discussing new projects, creative ideas,
            or opportunities to be part of your vision.
          </p>
          <a
            href="mailto:ferrissushi@gmail.com"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground text-sm sm:text-base font-medium rounded-full hover-lift hover-glow transition-all"
          >
            <Send className="w-5 h-5" />
            Get in Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-3 sm:gap-4 mb-10 sm:mb-12">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 sm:p-4 rounded-xl bg-secondary hover:bg-muted transition-colors group"
              aria-label={social.name}
            >
              <social.icon className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground group-hover:text-foreground transition-colors" />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ferrissushi. Built with passion and love :)
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
