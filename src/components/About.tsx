import { Code2, Palette, Zap } from "lucide-react";

const About = () => {
  const skills = [
    {
      icon: <Palette className="h-6 w-6" />,
      title: "UI/UX Design",
      description: "Creating intuitive and aesthetically pleasing user interfaces with attention to detail."
    },
    {
      icon: <Code2 className="h-6 w-6" />,
      title: "Web Development",
      description: "Building responsive and performant web applications using modern frameworks."
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Creative Solutions",
      description: "Transforming complex problems into simple, elegant digital experiences."
    }
  ];

  return (
    <section id="about" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm a passionate designer and developer who loves creating meaningful digital experiences
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="p-8 bg-card rounded-xl shadow-card hover:shadow-warm transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {skill.title}
              </h3>
              <p className="text-muted-foreground">
                {skill.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-hero rounded-2xl p-12 text-center shadow-warm">
          <h3 className="text-3xl font-bold text-primary-foreground mb-4">
            Let's Create Something Amazing
          </h3>
          <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
            With expertise in both design and development, I bring a unique perspective 
            to every project, ensuring both beauty and functionality.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
