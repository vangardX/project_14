import { motion } from "framer-motion";

const skills = [
  { name: "React", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "Node.js", level: 80 },
  { name: "Next.js", level: 85 },
  { name: "Tailwind CSS", level: 95 },
  { name: "PostgreSQL", level: 75 },
  { name: "GraphQL", level: 70 },
  { name: "Docker", level: 65 },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border">
                <img
                  src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?fit=crop&w=800&q=80"
                  alt="Programming setup"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-xl overflow-hidden border border-border shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1504639725590-34d0984388bd?fit=crop&w=300&q=80"
                  alt="Code close-up"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Technical Skills
              </h2>
              <p className="text-muted-foreground text-lg">
                My technical toolkit consists of modern frameworks and tools that help me build robust and scalable applications.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="p-4 rounded-lg border border-border bg-card hover:bg-accent transition-colors group"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium group-hover:text-accent-foreground transition-colors">{skill.name}</h3>
                    <span className="text-xs text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="bg-foreground h-full rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
