import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager at TechFlow",
    content: "Alex is an exceptional developer who consistently delivers high-quality code. His attention to detail and ability to solve complex problems made him an invaluable asset to our team.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=150&q=80",
  },
  {
    name: "Michael Chen",
    role: "CTO at StartupX",
    content: "Working with Alex was a pleasure. He understood our vision perfectly and executed it with precision. The application he built for us exceeded our expectations.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=150&q=80",
  },
  {
    name: "Emily Davis",
    role: "Founder at DesignStudio",
    content: "Alex has a unique ability to bridge the gap between design and engineering. He implemented our designs flawlessly and even suggested improvements that enhanced the overall user flow.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fit=crop&w=150&q=80",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Client Testimonials
        </h2>

        <div className="max-w-4xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2 pl-6">
                  <Card className="bg-card border-border h-full">
                    <CardContent className="pt-6 p-6">
                      <Quote className="text-muted-foreground mb-4 w-8 h-8 opacity-30" />
                      <p className="text-muted-foreground text-base italic mb-6">"{testimonial.content}"</p>
                      <div className="flex items-center gap-3">
                        <img 
                          src={testimonial.avatar} 
                          alt={testimonial.name} 
                          className="w-10 h-10 rounded-full object-cover border border-border"
                        />
                        <div>
                          <h4 className="font-semibold text-foreground text-sm">{testimonial.name}</h4>
                          <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex bg-card border-border hover:bg-accent" />
            <CarouselNext className="hidden md:flex bg-card border-border hover:bg-accent" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
