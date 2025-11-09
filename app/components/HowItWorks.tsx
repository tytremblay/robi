import { CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Choose a Task",
    description: "Select from Robi's library of age-appropriate chores or create your own.",
  },
  {
    number: "2",
    title: "Robi Guides",
    description: "Your child gets step-by-step guidance with encouraging words along the way.",
  },
  {
    number: "3",
    title: "Celebrate Success",
    description: "Robi celebrates completion with praise, rewards, and fun achievements!",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative z-10">
              <img 
                src="/kids-chores.png" 
                alt="Happy children doing chores with Robi robot helper" 
                className="rounded-3xl shadow-2xl w-full"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-secondary rounded-3xl -z-10 opacity-20" />
          </div>
          
          {/* Right - Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">
                How <span className="text-gradient">Robi</span> Works
              </h2>
              <p className="text-xl text-muted-foreground">
                Three simple steps to transform chores into fun activities your kids will love.
              </p>
            </div>
            
            <div className="space-y-6">
              {steps.map((step) => (
                <div 
                  key={step.number}
                  className="flex gap-4 p-6 rounded-2xl bg-gradient-to-r from-muted/50 to-transparent hover:from-muted/70 transition-all duration-300"
                >
                  <div className="shrink-0 w-12 h-12 rounded-full gradient-hero flex items-center justify-center text-white font-bold text-xl">
                    {step.number}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      {step.title}
                      <CheckCircle2 className="w-5 h-5 text-california" />
                    </h3>
                    <p className="text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
