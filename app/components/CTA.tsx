import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const benefits = [
  "Free to start, no credit card needed",
  "Works on all devices",
  "Personalized for your family",
  "Cancel anytime",
];

export const CTA = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-secondary opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-primary/20 shadow-2xl overflow-hidden">
            <div className="gradient-hero p-1">
              <CardContent className="bg-background p-12 space-y-8">
                <div className="text-center space-y-4">
                  <h2 className="text-4xl md:text-5xl font-bold">
                    Ready to Make Chores <span className="text-gradient">Fun</span>?
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    Join thousands of families who&apos;ve transformed household tasks into joyful moments.
                  </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 py-6">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-california shrink-0" />
                      <span className="text-foreground font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button 
                    size="lg" 
                    className="gradient-hero text-white font-semibold text-lg px-8 hover:scale-105 transition-transform group"
                  >
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-2 border-azure text-azure hover:bg-azure/10 font-semibold text-lg px-8"
                  >
                    Schedule Demo
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
