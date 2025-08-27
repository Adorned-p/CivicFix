import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, AlertCircle, CheckCircle, Clock } from "lucide-react";

interface StatsDashboardProps {
  totalIssues: number;
  openIssues: number;
  inProgressIssues: number;
  resolvedIssues: number;
  resolutionRate: number;
}

export function StatsDashboard({
  totalIssues,
  openIssues,
  inProgressIssues,
  resolvedIssues,
  resolutionRate
}: StatsDashboardProps) {
  return (
    <section className="py-16 bg-gradient-map">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Community Impact</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real-time transparency showing how our community drives positive change
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <Card className="text-center shadow-card">
            <CardHeader className="pb-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Issues
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-3xl font-bold text-primary">{totalIssues}</div>
            </CardContent>
          </Card>

          <Card className="text-center shadow-card">
            <CardHeader className="pb-3">
              <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <AlertCircle className="w-6 h-6 text-destructive" />
              </div>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Open Issues
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-3xl font-bold text-destructive">{openIssues}</div>
            </CardContent>
          </Card>

          <Card className="text-center shadow-card">
            <CardHeader className="pb-3">
              <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <Clock className="w-6 h-6 text-warning" />
              </div>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                In Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-3xl font-bold text-warning">{inProgressIssues}</div>
            </CardContent>
          </Card>

          <Card className="text-center shadow-card">
            <CardHeader className="pb-3">
              <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Resolved
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-3xl font-bold text-success">{resolvedIssues}</div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Card className="inline-block p-6 shadow-elevated bg-gradient-civic">
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">{resolutionRate}%</div>
              <div className="text-white/90">Resolution Rate</div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}