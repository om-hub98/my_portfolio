import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Modern E-Commerce Platform",
      description: "A full-featured online store with seamless checkout and intuitive product browsing experience.",
      image: project1,
      tags: ["React", "UI/UX", "E-Commerce"],
      link: "#"
    },
    {
      title: "Mobile Banking App",
      description: "Sleek and secure mobile application for modern banking needs with advanced features.",
      image: project2,
      tags: ["Mobile", "Fintech", "Design"],
      link: "#"
    },
    {
      title: "Brand Identity System",
      description: "Complete branding package including logo, color palette, and visual guidelines.",
      image: project3,
      tags: ["Branding", "Design", "Identity"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 px-4 bg-gradient-subtle">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of my recent work showcasing design and development expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="group overflow-hidden border-none shadow-card hover:shadow-warm transition-all duration-300 hover:-translate-y-2 bg-card"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={`${project.title} showcase`}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-accent/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a 
                    href={project.link}
                    className="p-3 bg-primary-foreground rounded-full hover:scale-110 transition-transform"
                    aria-label={`View ${project.title} project`}
                  >
                    <ExternalLink className="h-6 w-6 text-primary" />
                  </a>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge 
                      key={tagIndex} 
                      variant="secondary"
                      className="bg-secondary/50 text-secondary-foreground hover:bg-secondary"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
