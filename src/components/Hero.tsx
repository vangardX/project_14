import { TypeAnimation } from "react-type-animation";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-muted/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-muted/30 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-secondary border border-border text-sm text-foreground mb-6">
              Available for freelance work
            </span>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Hi, I'm <span className="text-foreground">Alex</span>
              <br />
              <span className="text-muted-foreground">
                <TypeAnimation
                  sequence={[
                    "Building scalable apps",
                    1000,
                    "Crafting user experiences",
                    1000,
                    "Solving complex problems",
                    1000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
              I'm a Full Stack Developer based in Pune, India. I specialize in building exceptional digital experiences that are fast, accessible, and responsive.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <a
                href="#projects"
                className="px-8 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-3 rounded-md bg-secondary text-secondary-foreground border border-border font-medium hover:bg-accent transition-all"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden md:block"
          >
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden border border-border">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?fit=crop&w=800&q=80" 
                  alt="Developer workspace" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-xl overflow-hidden border border-border shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?fit=crop&w=300&q=80" 
                  alt="Code on screen" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-28 h-28 rounded-xl overflow-hidden border border-border shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?fit=crop&w=300&q=80" 
                  alt="Laptop coding" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors animate-bounce block">
          <ArrowDown size={24} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
