import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Trophy, Lightbulb, Heart, Star, Zap } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Encouraging Praise",
    description: "Robi celebrates every accomplishment with personalized praise that builds confidence and motivation.",
    color: "california",
  },
  {
    icon: Lightbulb,
    title: "Creative Task Ideas",
    description: "Get inspired by fun, age-appropriate chore ideas that turn cleaning into an engaging activity.",
    color: "azure",
  },
  {
    icon: Trophy,
    title: "Achievement Tracking",
    description: "Watch your child's progress and celebrate milestones with Robi's reward system.",
    color: "supernova",
  },
  {
    icon: Heart,
    title: "Supportive Guidance",
    description: "Robi provides gentle reminders and positive reinforcement to keep kids engaged and happy.",
    color: "purple",
  },
  {
    icon: Star,
    title: "Personalized Experience",
    description: "Adapts to your child's age, interests, and abilities for the perfect level of challenge.",
    color: "california",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    description: "Real-time encouragement and tips help kids learn and improve with every task.",
    color: "azure",
  },
];

const colorClasses: Record<string, string> = {
  california: "bg-california/10 text-california",
  azure: "bg-azure/10 text-azure",
  supernova: "bg-supernova/10 text-supernova",
  purple: "bg-purple/10 text-purple",
};

export const Features = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Why Kids <span className="text-gradient">Love</span> Robi
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Robi makes household tasks fun with AI-powered encouragement, creative ideas, and positive energy.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="hover-lift border-2 hover:border-primary/20 transition-all duration-300"
              >
                <CardContent className="p-6 space-y-4">
                  <div className={`w-14 h-14 rounded-2xl ${colorClasses[feature.color]} flex items-center justify-center`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
