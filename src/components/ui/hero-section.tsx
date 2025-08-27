import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, MapPin, Users, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-civic.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero opacity-95"></div>
      
      {/* Hero image overlay */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main heading */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white">
              Fix Your
              <span className="block bg-gradient-to-r from-white to-primary-light bg-clip-text text-transparent">
                Community
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Report civic issues, track progress, and build a better India—one photo at a time
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" variant="secondary" className="shadow-civic">
              <Camera className="w-5 h-5 mr-2" />
              Report an Issue
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <MapPin className="w-5 h-5 mr-2" />
              View Map
            </Button>
          </div>

          {/* Feature cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <Card className="p-6 bg-white/90 backdrop-blur-sm border-0 shadow-card">
              <Camera className="w-12 h-12 text-primary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Snap & Report</h3>
              <p className="text-muted-foreground text-sm">
                Take a photo, add location, and report civic issues instantly
              </p>
            </Card>
            
            <Card className="p-6 bg-white/90 backdrop-blur-sm border-0 shadow-card">
              <Users className="w-12 h-12 text-secondary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Community Voice</h3>
              <p className="text-muted-foreground text-sm">
                Upvote issues to show community priority and severity
              </p>
            </Card>
            
            <Card className="p-6 bg-white/90 backdrop-blur-sm border-0 shadow-card">
              <TrendingUp className="w-12 h-12 text-accent mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Track Progress</h3>
              <p className="text-muted-foreground text-sm">
                Monitor issue resolution and hold authorities accountable
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}