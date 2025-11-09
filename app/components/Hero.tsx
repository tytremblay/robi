import { Button } from "@/components/ui/button";
import { Sparkles, Heart } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-supernova/20 via-background to-azure/10">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-california/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-azure/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-supernova/20 text-california px-4 py-2 rounded-full text-sm font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Chore Helper</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Meet <span className="text-gradient">Robi</span>, Your
              <br />
              Family&apos;s Little Helper
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Transform household chores into fun adventures! Robi motivates kids with praise, 
              creative tasks, and positive energy—making tidying up something they&apos;ll actually enjoy.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="gradient-hero text-white font-semibold text-lg px-8 hover:scale-105 transition-transform">
                Get Started Free
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-azure text-azure hover:bg-azure/10 font-semibold text-lg px-8">
                Watch Demo
              </Button>
            </div>
            
            <div className="flex items-center gap-6 justify-center lg:justify-start text-sm">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-california fill-california" />
                <span className="font-medium">Loved by 10K+ families</span>
              </div>
              <div className="text-muted-foreground">No credit card required</div>
            </div>
          </div>
          
          {/* Right content - Robi image */}
          <div className="relative">
            <div className="relative z-10 animate-float">
              <img 
                src="/robi-hero.png" 
                alt="Robi the friendly AI robot helper waving hello" 
                className="w-full max-w-lg mx-auto drop-shadow-2xl"
              />
            </div>
            {/* Decorative circles */}
            <div className="absolute top-1/4 right-0 w-64 h-64 bg-supernova/20 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-1/4 left-0 w-48 h-48 bg-purple/20 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};
