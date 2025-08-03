import { useState, useEffect } from "react";
import { Brain, ArrowLeft, ExternalLink, AlertTriangle, CheckCircle, Clock, TrendingUp, Users, Calendar, BarChart3, FileText, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link as RouterLink } from "react-router-dom";

interface Issue {
  id: string;
  title: string;
  type: "bug" | "task" | "story" | "epic";
  status: "todo" | "in-progress" | "review" | "done" | "blocked";
  priority: "low" | "medium" | "high" | "critical";
  assignee: string;
  project: string;
  dueDate?: string;
  description: string;
  url: string;
  source: "jira" | "trello";
  tags: string[];
}

interface AnalysisInsight {
  id: string;
  type: "risk" | "opportunity" | "bottleneck" | "recommendation";
  title: string;
  description: string;
  impact: "low" | "medium" | "high";
  confidence: number;
  relatedIssues: string[];
  actionItems: string[];
}

export default function AnalysisReport() {
  const [issues, setIssues] = useState<Issue[]>([
    {
      id: "PROJ-123",
      title: "Mobile app crashes on login",
      type: "bug",
      status: "blocked",
      priority: "critical",
      assignee: "Sarah Chen",
      project: "Project Alpha",
      dueDate: "2024-01-15",
      description: "Users experiencing crashes when attempting to log in on iOS devices. Blocking release.",
      url: "https://company.atlassian.net/browse/PROJ-123",
      source: "jira",
      tags: ["mobile", "authentication", "critical"]
    },
    {
      id: "PROJ-124",
      title: "API rate limit optimization",
      type: "task",
      status: "in-progress", 
      priority: "high",
      assignee: "Mike Johnson",
      project: "Project Alpha",
      dueDate: "2024-01-12",
      description: "Implement caching and rate limiting to handle increased traffic load.",
      url: "https://company.atlassian.net/browse/PROJ-124",
      source: "jira",
      tags: ["api", "performance", "backend"]
    },
    {
      id: "TRELLO-001",
      title: "UI Design Review",
      type: "task",
      status: "review",
      priority: "medium",
      assignee: "Jenny Smith",
      project: "Project Beta",
      description: "Review and approve final UI designs for new feature set.",
      url: "https://trello.com/c/abc123/ui-design-review",
      source: "trello",
      tags: ["design", "ui", "review"]
    },
    {
      id: "PROJ-125",
      title: "Database migration script",
      type: "task",
      status: "todo",
      priority: "high",
      assignee: "Tom Wilson",
      project: "Project Alpha",
      dueDate: "2024-01-10",
      description: "Create and test database migration for new user authentication system.",
      url: "https://company.atlassian.net/browse/PROJ-125",
      source: "jira",
      tags: ["database", "migration", "backend"]
    }
  ]);

  const [insights, setInsights] = useState<AnalysisInsight[]>([
    {
      id: "1",
      type: "risk",
      title: "Critical Release Blocker Detected",
      description: "Mobile app login crash (PROJ-123) is blocking the scheduled release. This high-priority issue has been in 'blocked' status for 3 days.",
      impact: "high",
      confidence: 95,
      relatedIssues: ["PROJ-123"],
      actionItems: [
        "Escalate to senior iOS developer",
        "Create hotfix branch for immediate deployment",
        "Set up emergency testing environment",
        "Notify stakeholders about potential release delay"
      ]
    },
    {
      id: "2", 
      type: "bottleneck",
      title: "API Performance Dependency Chain",
      description: "API rate limit task (PROJ-124) is a dependency for 3 other features. Delay here will cascade to other deliverables.",
      impact: "medium",
      confidence: 87,
      relatedIssues: ["PROJ-124"],
      actionItems: [
        "Prioritize API optimization work",
        "Consider parallel development approach",
        "Add additional backend developer to task",
        "Implement temporary workarounds for dependent features"
      ]
    },
    {
      id: "3",
      type: "opportunity",
      title: "Team Velocity Optimization",
      description: "Tom Wilson has available capacity while Sarah Chen is overloaded. Database task (PROJ-125) could be accelerated.",
      impact: "medium",
      confidence: 78,
      relatedIssues: ["PROJ-125"],
      actionItems: [
        "Reassign database migration to Tom",
        "Move additional tasks from Sarah's queue",
        "Cross-train team members for better load distribution",
        "Update sprint planning to reflect new assignments"
      ]
    },
    {
      id: "4",
      type: "recommendation",
      title: "Design Review Process Improvement",
      description: "UI Design Review (TRELLO-001) has been in review status for 5 days. Consider implementing automated design validation.",
      impact: "low",
      confidence: 65,
      relatedIssues: ["TRELLO-001"],
      actionItems: [
        "Set up design review SLA (2-day max)",
        "Implement automated design compliance checks",
        "Create design review checklist template",
        "Schedule regular design sync meetings"
      ]
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "done": return "bg-success/10 text-success border-success/20";
      case "in-progress": return "bg-info/10 text-info border-info/20";
      case "review": return "bg-warning/10 text-warning border-warning/20";
      case "blocked": return "bg-destructive/10 text-destructive border-destructive/20";
      default: return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-destructive text-destructive-foreground";
      case "high": return "bg-warning text-warning-foreground";
      case "medium": return "bg-info text-info-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "risk": return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case "opportunity": return <TrendingUp className="h-5 w-5 text-success" />;
      case "bottleneck": return <Clock className="h-5 w-5 text-warning" />;
      default: return <CheckCircle className="h-5 w-5 text-info" />;
    }
  };

  const openExternalIssue = (url: string) => {
    window.open(url, '_blank');
  };

  const generateReport = () => {
    // Simulate generating a report
    console.log("Generating comprehensive analysis report...");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <RouterLink to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </RouterLink>
              <div className="flex items-center space-x-2">
                <Brain className="h-6 w-6 text-primary" />
                <h1 className="text-2xl font-bold text-foreground">AI Analysis Report</h1>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={generateReport}>
                <FileText className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Badge className="bg-success/10 text-success border-success/20">
                Last updated: 2 minutes ago
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <div>
                  <div className="text-2xl font-bold text-foreground">3</div>
                  <div className="text-sm text-muted-foreground">High Risk Issues</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-warning" />
                <div>
                  <div className="text-2xl font-bold text-foreground">2</div>
                  <div className="text-sm text-muted-foreground">Bottlenecks</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-success" />
                <div>
                  <div className="text-2xl font-bold text-foreground">4</div>
                  <div className="text-sm text-muted-foreground">Opportunities</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold text-foreground">87%</div>
                  <div className="text-sm text-muted-foreground">Health Score</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="insights" className="space-y-6">
          <TabsList>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
            <TabsTrigger value="issues">Connected Issues</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
          </TabsList>

          {/* AI Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {insights.map((insight) => (
                <Card key={insight.id} className="relative">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        {getInsightIcon(insight.type)}
                        <div className="flex-1">
                          <CardTitle className="text-lg flex items-center space-x-2">
                            <span>{insight.title}</span>
                            <Badge variant="outline" className="text-xs capitalize">
                              {insight.type}
                            </Badge>
                          </CardTitle>
                          <CardDescription className="mt-2">
                            {insight.description}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={
                          insight.impact === 'high' ? 'bg-destructive text-destructive-foreground' :
                          insight.impact === 'medium' ? 'bg-warning text-warning-foreground' :
                          'bg-muted text-muted-foreground'
                        }>
                          {insight.impact} impact
                        </Badge>
                        <div className="text-sm text-muted-foreground">
                          {insight.confidence}% confidence
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Related Issues */}
                    {insight.relatedIssues.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-2">Related Issues:</h4>
                        <div className="flex flex-wrap gap-2">
                          {insight.relatedIssues.map((issueId) => {
                            const issue = issues.find(i => i.id === issueId);
                            return issue ? (
                              <Button
                                key={issueId}
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs"
                                onClick={() => openExternalIssue(issue.url)}
                              >
                                <ExternalLink className="h-3 w-3 mr-1" />
                                {issue.id}
                              </Button>
                            ) : null;
                          })}
                        </div>
                      </div>
                    )}

                    {/* Action Items */}
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2">Recommended Actions:</h4>
                      <ul className="space-y-1">
                        {insight.actionItems.map((action, index) => (
                          <li key={index} className="text-sm text-muted-foreground flex items-start">
                            <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Connected Issues Tab */}
          <TabsContent value="issues" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Connected Issues from Jira & Trello</h3>
              <div className="flex items-center space-x-2">
                <Badge variant="outline">Jira: 3 issues</Badge>
                <Badge variant="outline">Trello: 1 issue</Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {issues.map((issue) => (
                <Card key={issue.id} className="hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => openExternalIssue(issue.url)}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="font-mono text-sm text-primary">{issue.id}</span>
                          <Badge className={getStatusColor(issue.status)}>
                            {issue.status.replace('-', ' ')}
                          </Badge>
                          <Badge className={getPriorityColor(issue.priority)}>
                            {issue.priority}
                          </Badge>
                          <span className="text-xs bg-accent/30 px-2 py-1 rounded capitalize">
                            {issue.source}
                          </span>
                        </div>
                        
                        <h4 className="font-medium text-foreground mb-1">{issue.title}</h4>
                        <p className="text-sm text-muted-foreground mb-3">{issue.description}</p>
                        
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span>👤 {issue.assignee}</span>
                          <span>📁 {issue.project}</span>
                          {issue.dueDate && <span>📅 Due {issue.dueDate}</span>}
                        </div>
                        
                        {issue.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {issue.tags.map((tag) => (
                              <span key={tag} className="text-xs bg-muted/50 px-2 py-1 rounded">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Issue Resolution Trends</CardTitle>
                  <CardDescription>Average time to resolve issues by priority</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Critical</span>
                      <span className="text-sm font-medium">2.3 days</span>
                    </div>
                    <Progress value={85} className="h-2" />
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">High</span>
                      <span className="text-sm font-medium">4.7 days</span>
                    </div>
                    <Progress value={60} className="h-2" />
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Medium</span>
                      <span className="text-sm font-medium">8.2 days</span>
                    </div>
                    <Progress value={40} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Team Performance</CardTitle>
                  <CardDescription>Issues completed this sprint</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Sarah Chen</span>
                      <span className="text-sm font-medium">12 issues</span>
                    </div>
                    <Progress value={75} className="h-2" />
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Mike Johnson</span>
                      <span className="text-sm font-medium">9 issues</span>
                    </div>
                    <Progress value={60} className="h-2" />
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Tom Wilson</span>
                      <span className="text-sm font-medium">7 issues</span>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
