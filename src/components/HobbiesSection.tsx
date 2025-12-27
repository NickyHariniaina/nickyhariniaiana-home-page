import blenderShowcase from "@/assets/blender-showcase.jpg";
import { Palette, Box, Lightbulb } from "lucide-react";

const hobbies = [
  {
    icon: Box,
    title: "3D Modeling",
    description: "Creating detailed 3D models and environments in Blender, from hard-surface modeling to organic sculpts.",
  },
  {
    icon: Palette,
    title: "Material Design",
    description: "Experimenting with procedural materials, shaders, and textures to achieve photorealistic results.",
  },
  {
    icon: Lightbulb,
    title: "Rendering",
    description: "Crafting cinematic lighting setups and renders using Cycles and Eevee engines.",
  },
];

const HobbiesSection = () => {
  return (
    <section id="hobbies" className="py-16 sm:py-24 px-6 sm:px-8 lg:px-12">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-foreground">Beyond Code</h2>
        <p className="text-sm sm:text-base text-muted-foreground mb-8 sm:mb-12 max-w-2xl">
          When I'm not building systems, I explore the creative world of 3D art with Blender.
        </p>

        {/* Blender Showcase */}
        <div className="mb-8 sm:mb-12 group">
          <div className="relative overflow-hidden rounded-xl border border-border">
            <img
              src={blenderShowcase}
              alt="3D Blender artwork showcase"
              className="w-full h-48 sm:h-64 md:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
              <span className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-accent/20 backdrop-blur-sm text-accent-foreground text-xs sm:text-sm font-medium">
                <Box className="w-4 h-4" />
                Made with Blender
              </span>
            </div>
          </div>
        </div>

        {/* Hobby Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {hobbies.map((hobby, index) => (
            <div
              key={hobby.title}
              className="p-4 sm:p-6 bg-card border border-border rounded-xl hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-3 sm:mb-4">
                <hobby.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-1.5 sm:mb-2 text-card-foreground">{hobby.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{hobby.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HobbiesSection;
