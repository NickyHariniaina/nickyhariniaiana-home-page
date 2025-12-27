import profileImage from "@/assets/profile-placeholder.jpg";

const languages = [
  { name: "Rust", color: "rust", icon: "🦀" },
  { name: "Java", color: "java", icon: "☕" },
  { name: "TypeScript", color: "typescript", icon: "TS" },
  { name: "Python", color: "python", icon: "🐍" },
  { name: "Go", color: "go", icon: "Go" },
];

const HeroSection = () => {
  return (
    <section id="about" className="min-h-screen pt-28 pb-16 px-6 sm:px-8 lg:px-12">
      <div className="max-w-3xl mx-auto">
        {/* Profile Section */}
        <div className="flex flex-col items-center md:items-start md:flex-row gap-6 md:gap-8 mb-12 animate-fade-in-up">
          <div className="relative group flex-shrink-0">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-50 blur group-hover:opacity-75 transition-opacity duration-300" />
            <img
              src={profileImage}
              alt="Profile"
              className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-background"
            />
          </div>

          <div className="text-center md:text-left flex-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-foreground">
              Your Name
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gradient font-semibold mb-3">
              Backend & System Developer
            </p>
            <p className="text-sm sm:text-base text-muted-foreground max-w-lg leading-relaxed">
              Passionate about building scalable systems, crafting efficient algorithms, 
              and diving deep into low-level programming. I love working with distributed 
              systems and exploring the intersection of performance and elegance.
            </p>
          </div>
        </div>

        {/* Languages Cards */}
        <div className="mt-10 md:mt-12">
          <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 sm:mb-6 text-center md:text-left animate-fade-in">
            Favorite Technologies
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4">
            {languages.map((lang, index) => (
              <div
                key={lang.name}
              className="group relative bg-card border border-border rounded-lg p-3 sm:p-4 hover-lift hover-glow cursor-default"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col items-center gap-1 sm:gap-2">
                <span className="text-xl sm:text-2xl">{lang.icon}</span>
                <span className="font-medium text-xs sm:text-sm text-card-foreground">{lang.name}</span>
                </div>
                <div 
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{ backgroundColor: `hsl(var(--${lang.color}))` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
