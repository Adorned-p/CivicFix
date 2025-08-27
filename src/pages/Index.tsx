import { HeroSection } from "@/components/ui/hero-section";
import { IssueCard } from "@/components/ui/issue-card";
import { StatsDashboard } from "@/components/ui/stats-dashboard";
import { Button } from "@/components/ui/button";
import { mockIssues, mockStats } from "@/components/ui/mock-data";
import { MapPin, Plus } from "lucide-react";
import { useState } from "react";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  const categories = ["all", "Roads", "Lighting", "Sanitation", "Water"];
  
  const filteredIssues = selectedCategory === "all" 
    ? mockIssues 
    : mockIssues.filter(issue => issue.category === selectedCategory);

  const handleUpvote = (id: string) => {
    console.log(`Upvoted issue ${id}`);
    // In a real app, this would update the backend
  };

  const handleViewDetails = (id: string) => {
    console.log(`View details for issue ${id}`);
    // In a real app, this would navigate to the issue detail page
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Stats Dashboard */}
      <StatsDashboard {...mockStats} />
      
      {/* Recent Issues Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">Recent Issues</h2>
              <p className="text-muted-foreground">
                Latest civic issues reported by the community
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="capitalize"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIssues.map((issue) => (
              <IssueCard
                key={issue.id}
                {...issue}
                onUpvote={handleUpvote}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="shadow-civic">
              <MapPin className="w-5 h-5 mr-2" />
              View All Issues on Map
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-civic">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Be the Change Your Community Needs
            </h2>
            <p className="text-white/90 text-lg">
              Every report matters. Help make your neighborhood better by reporting issues you encounter.
            </p>
            <Button size="lg" variant="secondary" className="shadow-elevated">
              <Plus className="w-5 h-5 mr-2" />
              Report Your First Issue
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            <strong>CivicFix</strong> - Empowering communities across India 🇮🇳
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;