import profileImage from "@/assets/ferrissushi.jpeg";
import { Button } from "@/components/ui/button";

const languages = [
  { name: "Rust", color: "rust" },
  { name: "Java", color: "java" },
  { name: "TypeScript", color: "typescript" },
  { name: "Python", color: "python" },
  { name: "Go", color: "go" },
];

const HeroSection = () => {
  return (
    <section id="about" className="min-h-screen pt-28 px-6 sm:px-8 lg:px-12">
      <div className="max-w-3xl mx-auto">
        {/* Profile Section */}
        <div className="flex flex-col items-center md:items-start md:flex-row gap-6 md:gap-8 mb-12 animate-fade-in-up">
          <div className="flex flex-col items-center gap-4">
            <img
              src={profileImage}
              alt="Profile"
              className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-background"
            />
            <Button variant="outline" asChild>
              <a
                href="./../assets/Nicky_Hariniaina_CV.pdf"
                download="Nicky_Hariniaina_CV.pdf"
              >
                Download my CV
              </a>
            </Button>
          </div>

          <div className="text-center md:text-left flex-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-foreground">
              Nicky Hariniaina
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gradient font-semibold mb-3">
              Back-end developer & IoT enthusiast
            </p>
            <p className="text-sm sm:text-base text-muted-foreground max-w-lg leading-relaxed">
              Computer Science enthusiast passionate about IoT engineering and
              aspiring to become an IoT engineer. I focus on building fast,
              reliable, and scalable systems and applications using Rust, Java,
              and Go.
              <br />
              <br />
              My main expertise lies in back-end development and systems
              programming, with a strong interest in designing software that
              interacts closely with hardware and distributed devices. <br />
              <br />I also have solid knowledge of front-end technologies,
              enabling me to understand and contribute to end-to-end IoT
              solutions.
            </p>
          </div>
        </div>

        {/* Languages Cards */}
        <div className="mt-10 md:mt-12">
          <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 sm:mb-6 text-center md:text-left animate-fade-in">
            I mainly use
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4">
            {languages.map((lang, index) => (
              <div
                key={lang.name}
                className="group relative bg-card border border-border rounded-lg p-3 sm:p-4 hover-lift hover-glow cursor-default"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-center gap-1 sm:gap-2">
                  <span className="font-medium text-xs sm:text-sm text-card-foreground">
                    {lang.name}
                  </span>
                </div>
                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{ backgroundColor: `hsl(var(--${lang.color}))` }}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 text-center animate-fade-in">
          <p>
            I'm currrently a second-year student at{" "}
            <a
              className="text-primary hover:underline font-medium"
              href="https://www.hei.school"
              target="_blank"
              rel="noopener noreferrer"
            >
              HEI (Haute Ecole d'Informatique)
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
