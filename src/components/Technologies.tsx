import { Badge } from "@/components/ui/badge";

const Technologies = () => {
  const techCategories = [
    {
      category: "Frontend",
      techs: ["React", "TypeScript", "Tailwind CSS", "Next.js", "HTML5", "CSS3"]
    },
    {
      category: "Backend",
      techs: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs"]
    },
    {
      category: "Tools & Others",
      techs: ["Git", "GitHub", "VS Code", "Figma", "Webpack", "Vite"]
    }
  ];

  return (
    <section id="technologies" className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Tools & Technologies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {techCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-8 shadow-card hover:shadow-warm transition-all duration-300"
            >
              <h3 className="text-2xl font-semibold text-foreground mb-6 pb-3 border-b border-border">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.techs.map((tech, techIndex) => (
                  <Badge 
                    key={techIndex}
                    variant="secondary"
                    className="text-sm px-3 py-1.5 hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
