import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Work Together
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              I'm currently available for freelance projects and full-time opportunities. If you have a project that needs some creative touch, feel free to drop me a message.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="w-5 h-5" />
                <span className="text-sm">alex.dev@example.com</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin className="w-5 h-5" />
                <span className="text-sm">linkedin.com/in/alexdev</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                <Github className="w-5 h-5" />
                <span className="text-sm">github.com/alexdev</span>
              </div>
            </div>

            <div className="flex gap-3">
              <a href="#" className="p-2.5 bg-secondary rounded-md border border-border hover:bg-accent transition-all">
                <Github size={18} />
              </a>
              <a href="#" className="p-2.5 bg-secondary rounded-md border border-border hover:bg-accent transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="p-2.5 bg-secondary rounded-md border border-border hover:bg-accent transition-all">
                <Twitter size={18} />
              </a>
            </div>

            <div className="mt-8 rounded-xl overflow-hidden border border-border hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?fit=crop&w=600&q=80"
                alt="Team collaboration"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>

          <form className="space-y-4 bg-card p-8 rounded-xl border border-border">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <Input id="name" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium">Subject</label>
              <Input id="subject" placeholder="Project Inquiry" />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <Textarea id="message" placeholder="Tell me about your project..." className="min-h-[150px]" />
            </div>
            <Button className="w-full">
              Send Message
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
