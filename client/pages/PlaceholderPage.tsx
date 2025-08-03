import { Brain, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface PlaceholderPageProps {
  title: string;
  description: string;
  suggestedFeatures?: string[];
}

export default function PlaceholderPage({ 
  title, 
  description, 
  suggestedFeatures = [] 
}: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">Pim</span>
            </Link>
            <Link to="/">
              <Button variant="outline" size="sm">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <Card>
            <CardHeader>
              <div className="mx-auto mb-4 w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                <Construction className="h-8 w-8 text-accent-foreground" />
              </div>
              <CardTitle className="text-2xl">{title}</CardTitle>
              <CardDescription className="text-lg">
                {description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {suggestedFeatures.length > 0 && (
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Planned Features:</h3>
                  <ul className="text-left space-y-2 text-muted-foreground">
                    {suggestedFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-4">
                  This page is under development. Continue the conversation to build out this feature!
                </p>
                <Link to="/">
                  <Button className="w-full">
                    Return to Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
