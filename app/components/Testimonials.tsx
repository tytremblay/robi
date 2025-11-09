import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Mom of two",
    content: "Robi has been a game-changer! My kids actually ask to do chores now. The positive reinforcement really works.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Father of three",
    content: "As a busy parent, Robi helps me teach responsibility in a fun way. My kids love the creative task suggestions!",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Single parent",
    content: "The encouragement from Robi is amazing. It's like having a patient, cheerful helper who never gets tired.",
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            What Parents Are <span className="text-gradient">Saying</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of happy families who&apos;ve discovered the magic of Robi.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="hover-lift border-2 hover:border-primary/20 transition-all duration-300"
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-supernova text-supernova" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed italic">
                  &quot;{testimonial.content}&quot;
                </p>
                <div className="pt-4 border-t">
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
