import { motion } from "framer-motion";
import { User, Globe, Code, Palette } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden border border-border p-1">
               <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&q=80" 
                alt="Profile" 
                className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-xl overflow-hidden border border-border shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?fit=crop&w=300&q=80" 
                alt="Working on laptop" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              About Me
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm a passionate Full Stack Developer based in Pune, India, dedicated to building high-quality web applications. With a strong foundation in modern web technologies, I strive to create seamless user experiences and scalable backend solutions.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              My journey in tech started with a curiosity for how things work on the internet, which led me to dive deep into coding. I enjoy turning complex problems into simple, beautiful, and intuitive designs.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card">
                <div className="p-2 bg-secondary rounded-md text-foreground">
                  <User size={18} />
                </div>
                <div>
                  <h4 className="font-medium text-sm">Experience</h4>
                  <p className="text-xs text-muted-foreground">3+ Years</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card">
                <div className="p-2 bg-secondary rounded-md text-foreground">
                  <Code size={18} />
                </div>
                <div>
                  <h4 className="font-medium text-sm">Projects</h4>
                  <p className="text-xs text-muted-foreground">20+ Completed</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card">
                <div className="p-2 bg-secondary rounded-md text-foreground">
                  <Globe size={18} />
                </div>
                <div>
                  <h4 className="font-medium text-sm">Clients</h4>
                  <p className="text-xs text-muted-foreground">Global Reach</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card">
                <div className="p-2 bg-secondary rounded-md text-foreground">
                  <Palette size={18} />
                </div>
                <div>
                  <h4 className="font-medium text-sm">Design</h4>
                  <p className="text-xs text-muted-foreground">UI/UX Focused</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
