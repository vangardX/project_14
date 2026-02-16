import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured online store with cart, checkout, and payment processing integration. Built with scalability in mind.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?fit=crop&w=800&q=80",
    tags: ["Next.js", "TypeScript", "Stripe", "Supabase"],
    github: "#",
    live: "#",
  },
  {
    title: "Task Management App",
    description: "A collaborative project management tool with real-time updates, drag-and-drop interface, and team analytics.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?fit=crop&w=800&q=80",
    tags: ["React", "Redux", "Node.js", "Socket.io"],
    github: "#",
    live: "#",
  },
  {
    title: "AI Content Generator",
    description: "An AI-powered application that generates marketing copy and social media posts based on user prompts.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?fit=crop&w=800&q=80",
    tags: ["OpenAI API", "React", "Tailwind", "Express"],
    github: "#",
    live: "#",
  },
  {
    title: "Finance Dashboard",
    description: "A comprehensive financial dashboard for tracking expenses, investments, and visualizing market trends.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=800&q=80",
    tags: ["Vue.js", "D3.js", "Firebase", "Material UI"],
    github: "#",
    live: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            A selection of projects that demonstrate my ability to solve real-world problems with code.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="overflow-hidden border-border bg-card hover:border-foreground/20 transition-all duration-300 h-full flex flex-col">
                <div className="relative overflow-hidden aspect-video">
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center gap-4">
                    <a href={project.github} className="p-3 bg-card rounded-full border border-border hover:bg-accent transition-colors">
                      <Github size={20} />
                    </a>
                    <a href={project.live} className="p-3 bg-card rounded-full border border-border hover:bg-accent transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardHeader>
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
