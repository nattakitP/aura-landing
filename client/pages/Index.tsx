import { useState, useEffect } from "react";
import { Brain, Calendar, CheckSquare, TrendingUp, Users, AlertCircle, BarChart3, Lightbulb, Clock, Target, ChevronDown, MessageCircle, Send, X, Info, Building, Folder, Sparkles, Zap, LayoutDashboard, MessageSquare, Minimize2, FileText, ExternalLink, ChevronUp, ArrowRight, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Link as RouterLink } from "react-router-dom";

interface AIMessage {
  type: "ai" | "user";
  message: string;
  timestamp: string;
  sources?: Array<{
    title: string;
    location: string;
    type: "file" | "database" | "api" | "calculation";
    relevance: string;
  }>;
  proposedChanges?: Array<{
    action: string;
    description: string;
    impact: "low" | "medium" | "high";
    reversible: boolean;
  }>;
}

export default function Index() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedProject, setSelectedProject] = useState("Project Alpha");
  const [activeTab, setActiveTab] = useState("chat");
  const [chatMessages, setChatMessages] = useState<AIMessage[]>([
    { 
      type: "ai", 
      message: "🎯 Good morning! I've analyzed your projects and found 3 high-priority items that need your attention today. Would you like me to walk you through them?", 
      timestamp: "9:00 AM",
      sources: [
        { title: "Project Status Dashboard", location: "/data/projects/alpha_status.json", type: "database", relevance: "Current project completion data" },
        { title: "Team Velocity Metrics", location: "/analytics/team_performance.csv", type: "file", relevance: "Historical team productivity analysis" }
      ]
    },
    { 
      type: "ai", 
      message: "📊 I also noticed Project Alpha is at 75% completion but has some potential blockers. Shall I create an action plan?", 
      timestamp: "9:01 AM",
      sources: [
        { title: "Jira API - Alpha Tasks", location: "/integrations/jira/project_alpha", type: "api", relevance: "Real-time task and blocker data" }
      ]
    }
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [quickChatOpen, setQuickChatOpen] = useState(false);
  const [quickMessage, setQuickMessage] = useState("");
  const [quickResponse, setQuickResponse] = useState("");
  const [quickIsTyping, setQuickIsTyping] = useState(false);
  const [quickHasResponse, setQuickHasResponse] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<any>(null);
  const [expandedSources, setExpandedSources] = useState<{ [key: number]: boolean }>({});

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Mock data for multiple projects
  const projects = [
    { id: "alpha", name: "Project Alpha", status: "active", team: 8 },
    { id: "beta", name: "Project Beta", status: "planning", team: 5 },
    { id: "gamma", name: "Project Gamma", status: "active", team: 12 },
    { id: "mobile", name: "Mobile App Refresh", status: "active", team: 6 }
  ];

  const upcomingMeetings = [
    { name: "Project Alpha Sync", time: "10:00 AM", attendees: 5, status: "ready" },
    { name: "Budget Review", time: "2:00 PM", attendees: 3, status: "needs-prep" },
    { name: "Sprint Planning", time: "4:30 PM", attendees: 8, status: "ready" }
  ];

  const blockers = [
    { project: "Mobile App", issue: "3 tasks overdue", severity: "high" },
    { project: "API Integration", issue: "Waiting on external team", severity: "medium" },
    { project: "UI Redesign", issue: "Designer approval needed", severity: "low" }
  ];

  const priorityProjects = [
    {
      name: "Project Alpha - Mobile Release",
      priority: "high",
      progress: 75,
      deadline: "Next Friday",
      estimatedHours: 18,
      whyPriority: "Critical path for Q1 revenue targets. Customer commitments made. Team blocked without this completion.",
      risks: ["API dependencies", "Testing timeline", "App store approval"],
      impact: "High - affects 10k+ users and $2M revenue"
    },
    {
      name: "API Integration - Phase 2",
      priority: "medium", 
      progress: 45,
      deadline: "End of month",
      estimatedHours: 32,
      whyPriority: "Foundation for next quarter features. Good buffer time available for quality assurance.",
      risks: ["Third-party API changes", "Documentation gaps"],
      impact: "Medium - enables future features, affects development velocity"
    }
  ];

  // AI Suggestions with preset prompts and proposed changes
  const aiSuggestions = [
    { 
      icon: "🔥", 
      title: "Urgent: Mobile Release Deadline", 
      message: "Project Alpha needs immediate attention - 3 critical tasks due tomorrow", 
      action: "Create Action Plan",
      prompt: "Create a detailed action plan for Project Alpha mobile release. We have 3 critical tasks due tomorrow and I need to understand the dependencies, assign responsibilities, and identify any risks that could impact our Friday deadline.",
      proposedChanges: [
        { action: "Reassign UI Review task from Sarah to Mike", description: "Sarah is overloaded (110% capacity), Mike has availability", impact: "medium", reversible: true },
        { action: "Create calendar invites for team sync", description: "Schedule emergency sync for tomorrow 9 AM with all stakeholders", impact: "low", reversible: true },
        { action: "Update project deadline in Jira", description: "Move 3 tasks to high priority and update due dates", impact: "high", reversible: true },
        { action: "Send notification to external API team", description: "Request immediate response on API rate limits issue", impact: "medium", reversible: false }
      ]
    },
    { 
      icon: "⚡", 
      title: "Team Velocity Optimization", 
      message: "I can reassign 2 tasks to increase delivery by 20%", 
      action: "Apply Changes",
      prompt: "Analyze my current team workload and suggest task reassignments to optimize velocity. Show me which 2 tasks should be reassigned and how this will increase our delivery speed by 20%. Include impact on current sprint goals.",
      proposedChanges: [
        { action: "Move Database Migration from Sarah to Tom", description: "Leverages Tom's SQL expertise, frees up 8h for Sarah", impact: "medium", reversible: true },
        { action: "Reassign Code Review Backlog from Jenny to Mike", description: "Mike has bandwidth and senior review experience", impact: "low", reversible: true },
        { action: "Update sprint capacity in planning tool", description: "Adjust team member allocations for optimized workflow", impact: "low", reversible: true }
      ]
    },
    { 
      icon: "📈", 
      title: "Budget Alert", 
      message: "Project Beta is 15% over budget. I've found 3 cost-saving opportunities", 
      action: "Review Options",
      prompt: "Provide a detailed budget analysis for Project Beta showing why we're 15% over budget. Present the 3 cost-saving opportunities you've identified with potential savings amounts and implementation timeline.",
      proposedChanges: [
        { action: "Renegotiate contractor scope", description: "Reduce contractor deliverables by 30%, save $8K", impact: "high", reversible: false },
        { action: "Optimize AWS infrastructure", description: "Switch to reserved instances, cleanup unused resources", impact: "medium", reversible: true },
        { action: "Simplify UI animations", description: "Reduce from 12 to 6 custom animations, save $4K", impact: "medium", reversible: false }
      ]
    },
    { 
      icon: "🎯", 
      title: "Meeting Prep Ready", 
      message: "Your 2 PM budget review agenda is ready with talking points", 
      action: "View Agenda",
      prompt: "Show me the complete agenda for my 2 PM budget review meeting. Include key talking points, data I should present, potential questions I might face, and recommended outcomes for the meeting.",
      proposedChanges: [
        { action: "Add agenda to calendar invite", description: "Update existing calendar event with detailed agenda", impact: "low", reversible: true },
        { action: "Share prep docs with attendees", description: "Email budget breakdown and Q1 projections to meeting attendees", impact: "low", reversible: false },
        { action: "Book conference room with presentation setup", description: "Reserve Room A with projector for data presentation", impact: "low", reversible: true }
      ]
    }
  ];

  // Enhanced AI responses with sources and references
  const getAIResponseWithSources = (prompt: string) => {
    if (prompt.includes("action plan for Project Alpha")) {
      return {
        message: `📋 **Project Alpha Action Plan - Critical Tasks for Tomorrow**

🎯 **Immediate Actions (Due Tomorrow):**
1. **API Integration Testing** (6h) - Assign to Sarah, blocker: external API rate limits
2. **UI Final Review** (3h) - Assign to Design team, dependency: API testing completion  
3. **App Store Submission Prep** (2h) - Assign to DevOps, needs: final build from UI team

⚠️ **Critical Dependencies:**
- External API team response needed by 2 PM today
- Design team has conflict with another project - recommend reassigning UI review to Mike

🚨 **Risk Mitigation:**
- API backup plan: Use cached responses for demo if API fails
- Parallel testing: Start app store prep docs while UI finalizes

📅 **Timeline:** All tasks must complete by Thursday 6 PM for Friday submission window.

Would you like me to create calendar invites and notify the team?`,
        sources: [
          { title: "Project Alpha Jira Board", location: "/jira/projects/ALPHA/board", type: "api", relevance: "Current task status and assignments" },
          { title: "Team Capacity Spreadsheet", location: "/files/team_capacity_q1.xlsx", type: "file", relevance: "Individual team member availability and workload" },
          { title: "External API Documentation", location: "/docs/external_apis/rate_limits.md", type: "file", relevance: "API rate limit constraints affecting testing" },
          { title: "App Store Guidelines", location: "/compliance/app_store_requirements.pdf", type: "file", relevance: "Submission requirements and timeline" }
        ]
      };
    }

    if (prompt.includes("team workload and suggest task reassignments")) {
      return {
        message: `⚡ **Team Velocity Optimization Analysis**

📊 **Current Workload Distribution:**
- Sarah: 110% capacity (overloaded)
- Mike: 75% capacity (available)
- Jenny: 95% capacity (at limit)
- Tom: 60% capacity (underutilized)

🔄 **Recommended Reassignments:**
1. **Move "Database Migration" from Sarah → Tom**
   - Time saved: 8 hours for Sarah
   - Tom expertise: Perfect fit (SQL specialist)
   
2. **Move "Code Review Backlog" from Jenny → Mike**
   - Time saved: 4 hours for Jenny
   - Mike bandwidth: Available + senior reviewer

📈 **Impact Projection:**
- **20% velocity increase** through better load balancing
- **2 days earlier** delivery on current sprint
- **Reduced burnout risk** for Sarah and Jenny

🎯 **Implementation:** Apply changes now or wait for tomorrow's standup?`,
        sources: [
          { title: "Team Workload Dashboard", location: "/analytics/team_workload.json", type: "database", relevance: "Real-time capacity and task assignments" },
          { title: "Sprint Velocity History", location: "/metrics/sprint_velocity_6months.csv", type: "file", relevance: "Historical team performance patterns" },
          { title: "Employee Skills Matrix", location: "/hr/skills_matrix.xlsx", type: "file", relevance: "Team member expertise and specializations" },
          { title: "Burnout Risk Assessment", location: "/analytics/burnout_indicators.py", type: "calculation", relevance: "Predictive model for team stress levels" }
        ]
      };
    }

    if (prompt.includes("budget analysis for Project Beta")) {
      return {
        message: `💰 **Project Beta Budget Analysis - 15% Overage**

📉 **Why We're Over Budget:**
- **External contractor fees:** +$12K (scope creep)
- **Additional AWS costs:** +$3.5K (unexpected traffic)
- **Design revisions:** +$2.8K (client change requests)
- **Total overage:** $18.3K (15% above $122K budget)

💡 **3 Cost-Saving Opportunities:**

**1. Renegotiate Contractor Scope** 💼
- **Savings:** $8K
- **Timeline:** 1 week negotiation
- **Risk:** Low (they want continued partnership)

**2. Optimize AWS Infrastructure** ☁️
- **Savings:** $2K/month ongoing
- **Timeline:** 2 days implementation  
- **Action:** Switch to reserved instances + cleanup unused resources

**3. Simplify UI Animations** 🎨
- **Savings:** $4K
- **Timeline:** Immediate
- **Trade-off:** Reduce from 12 to 6 custom animations

💰 **Total Potential Savings:** $14K (brings us $4K under original budget)

Should I proceed with any of these recommendations?`,
        sources: [
          { title: "Project Beta Budget Tracker", location: "/finance/project_beta_budget.xlsx", type: "file", relevance: "Detailed expense breakdown and variance analysis" },
          { title: "Contractor Agreement", location: "/contracts/external_contractor_sow.pdf", type: "file", relevance: "Original scope and pricing terms" },
          { title: "AWS Cost Explorer Data", location: "/aws/cost_analysis_3months.json", type: "api", relevance: "Infrastructure usage and cost patterns" },
          { title: "Design Change Log", location: "/design/change_requests_beta.log", type: "file", relevance: "Client-requested design modifications and costs" }
        ]
      };
    }

    if (prompt.includes("agenda for my 2 PM budget review")) {
      return {
        message: `🗓️ **Budget Review Meeting Agenda - 2:00 PM**

📋 **Meeting Structure (45 minutes):**

**Opening (5 min)**
- Q4 budget performance summary
- Current portfolio status: 3 projects on track, 1 over budget

**Project Beta Deep Dive (20 min)** 📈
- **Talking Point:** "15% overage due to scope expansion, not poor planning"
- **Key Data:** Show client-requested changes timeline
- **Recommendation:** Present 3 cost-saving options worth $14K
- **Expected Question:** "How do we prevent this in future?" 
  - Answer: Implement change request approval process

**Q1 Budget Planning (15 min)** 🎯
- **Resource allocation** for 4 active projects
- **Proposed 10% contingency** buffer for each project
- **ROI projections** based on current velocity

**Action Items & Next Steps (5 min)**
- **Decision needed:** Approve Project Beta cost-saving measures
- **Timeline:** Q1 budget approval by end of week

📊 **Documents to bring:**
- Project Beta detailed expense breakdown
- Q4 vs Q3 velocity comparison charts
- Q1 resource allocation spreadsheet

🎯 **Desired outcome:** Secure approval for Beta recovery plan and Q1 budget increase.`,
        sources: [
          { title: "Q4 Financial Report", location: "/finance/q4_financial_summary.pdf", type: "file", relevance: "Quarterly budget performance data" },
          { title: "Meeting Attendee Profiles", location: "/hr/meeting_attendees_preferences.json", type: "database", relevance: "Stakeholder communication styles and priorities" },
          { title: "Budget Template", location: "/templates/budget_review_template.pptx", type: "file", relevance: "Standard meeting format and required slides" },
          { title: "Q1 Projections Model", location: "/analytics/q1_budget_projections.py", type: "calculation", relevance: "Predictive budget modeling for next quarter" }
        ]
      };
    }

    // Default response
    return {
      message: "I can help you analyze that in detail. Let me break down the key factors and provide actionable recommendations...",
      sources: [
        { title: "Project Database", location: "/database/projects.db", type: "database", relevance: "General project information" }
      ]
    };
  };

  // Quick Chat AI responses - shorter and more focused
  const getQuickAIResponse = (message: string) => {
    if (message.toLowerCase().includes("project alpha") || message.toLowerCase().includes("mobile release")) {
      return "📱 **Project Alpha Status:** 75% complete, 3 critical tasks due tomorrow. Main blocker: external API rate limits. Recommend reassigning UI review from Sarah (overloaded) to Mike (available). Need API team response by 2 PM today.";
    }
    
    if (message.toLowerCase().includes("team") && message.toLowerCase().includes("workload")) {
      return "👥 **Team Analysis:** Sarah at 110% capacity (overloaded), Tom at 60% (underutilized). Move Database Migration to Tom for 20% velocity boost. Mike has bandwidth for code reviews.";
    }
    
    if (message.toLowerCase().includes("budget") || message.toLowerCase().includes("cost")) {
      return "💰 **Budget Alert:** Project Beta 15% over ($18.3K). Quick fixes: Renegotiate contractor (-$8K), optimize AWS (-$2K/month), simplify animations (-$4K). Total savings: $14K.";
    }
    
    if (message.toLowerCase().includes("meeting") || message.toLowerCase().includes("agenda")) {
      return "📅 **Today's Meetings:** Budget Review at 2 PM (agenda ready), Sprint Planning at 4:30 PM. Need to present Beta overage solutions and Q1 projections.";
    }
    
    if (message.toLowerCase().includes("priority") || message.toLowerCase().includes("urgent")) {
      return "🔥 **Top Priorities:** 1) Project Alpha tasks (due tomorrow), 2) Budget review prep, 3) Team workload rebalancing. Mobile release is critical path for Q1 revenue.";
    }
    
    if (message.toLowerCase().includes("blocker") || message.toLowerCase().includes("risk")) {
      return "⚠️ **Active Blockers:** 3 tasks overdue (Mobile App), external team dependency (API Integration), design approval needed (UI Redesign). High risk: API rate limits affecting testing.";
    }
    
    // Default quick responses
    const quickResponses = [
      "🎯 Based on current project data, I recommend focusing on Project Alpha's mobile release first - it's on the critical path for Q1 revenue targets.",
      "📊 I see 5 active blockers across your projects. The most urgent is the external API dependency affecting Project Alpha's timeline.",
      "⚡ Your team velocity is 87% - above average. Sarah is overloaded at 110% capacity while Tom is underutilized at 60%.",
      "💡 I've identified 3 optimization opportunities that could save $14K and improve delivery time by 2 days."
    ];
    
    return quickResponses[Math.floor(Math.random() * quickResponses.length)];
  };

  const showConfirmation = (suggestion: any) => {
    setPendingAction(suggestion);
    setConfirmationOpen(true);
  };

  const executeAction = () => {
    if (!pendingAction) return;
    
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add user prompt to chat
    setChatMessages(prev => [...prev, { 
      type: "user", 
      message: pendingAction.prompt, 
      timestamp 
    }]);

    // Switch to chat tab to show conversation
    setActiveTab("chat");

    // Show typing indicator
    setIsTyping(true);

    // Simulate AI thinking time and response
    setTimeout(() => {
      setIsTyping(false);
      const responseTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const aiResponse = getAIResponseWithSources(pendingAction.prompt);
      
      setChatMessages(prev => [...prev, { 
        type: "ai", 
        message: aiResponse.message, 
        timestamp: responseTime,
        sources: aiResponse.sources,
        proposedChanges: pendingAction.proposedChanges
      }] as any);
    }, 2000);

    setConfirmationOpen(false);
    setPendingAction(null);
  };

  const sendMessage = (message: string, isQuickChat = false) => {
    if (!message.trim()) return;
    
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatMessages(prev => [...prev, { type: "user", message, timestamp }]);
    
    // Show typing indicator
    setIsTyping(true);
    
    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false);
      const responses = [
        "I can help you analyze that project. Let me pull up the latest data and create a detailed breakdown...",
        "Based on your current workload, I recommend prioritizing the mobile release first. Here's why: [analyzes 15 data points]",
        "I've detected some potential blockers in your timeline. I'm creating action items and will notify the relevant team members.",
        "Your team velocity suggests you can complete this by Friday. I'm updating the timeline and dependencies now.",
        "I notice some dependencies that might affect your deadline. Let me break this down and suggest 3 alternative approaches."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const responseTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setChatMessages(prev => [...prev, { 
        type: "ai", 
        message: randomResponse, 
        timestamp: responseTime,
        sources: [
          { title: "Project Analytics", location: "/analytics/current_projects.json", type: "database", relevance: "Real-time project data" },
          { title: "User Query Analysis", location: "/nlp/query_context.py", type: "calculation", relevance: "Natural language processing results" }
        ]
      }]);
    }, 1000);
    
    if (isQuickChat) {
      setQuickMessage("");
      setActiveTab("chat");
    } else {
      setNewMessage("");
    }
  };

  const usePreset = (prompt: string) => {
    const fullPrompt = prompt.replace("{selectedProject}", selectedProject);
    setActiveTab("chat");
    sendMessage(fullPrompt);
  };

  // Quick Assistant functionality
  const sendQuickMessage = () => {
    if (!quickMessage.trim()) return;
    
    setQuickIsTyping(true);
    
    // Simulate AI response time
    setTimeout(() => {
      setQuickIsTyping(false);
      const response = getQuickAIResponse(quickMessage);
      setQuickResponse(response);
      setQuickHasResponse(true);
    }, 1500);
  };

  const expandToFullChat = () => {
    // Add the quick conversation to main chat
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatMessages(prev => [
      ...prev,
      { type: "user", message: quickMessage, timestamp },
      { 
        type: "ai", 
        message: quickResponse, 
        timestamp,
        sources: [
          { title: "Quick Analysis", location: "/quick/analysis.json", type: "calculation", relevance: "Contextual quick response data" }
        ]
      }
    ]);
    
    // Switch to chat tab and close quick chat
    setActiveTab("chat");
    closeQuickChat();
  };

  const closeQuickChat = () => {
    setQuickChatOpen(false);
    setQuickMessage("");
    setQuickResponse("");
    setQuickHasResponse(false);
    setQuickIsTyping(false);
  };

  const toggleSources = (messageIndex: number) => {
    setExpandedSources(prev => ({
      ...prev,
      [messageIndex]: !prev[messageIndex]
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Brain className="h-8 w-8 text-secondary" />
                <span className="text-2xl font-bold text-foreground">Pim</span>
              </div>
              <div className="flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <Badge variant="default" className="bg-primary">
                  AI Assistant Active
                </Badge>
              </div>
              
              {/* Project Switcher */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Building className="h-4 w-4" />
                    {selectedProject}
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-64">
                  <div className="p-2 text-sm font-medium text-muted-foreground">Switch Project</div>
                  {projects.map((project) => (
                    <DropdownMenuItem 
                      key={project.id}
                      onClick={() => setSelectedProject(project.name)}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-2">
                        <Folder className="h-4 w-4" />
                        <span>{project.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          {project.team} team
                        </Badge>
                        <div className={`w-2 h-2 rounded-full ${
                          project.status === 'active' ? 'bg-success' : 'bg-warning'
                        }`} />
                      </div>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            
            <div className="flex items-center space-x-4">
              <RouterLink to="/settings">
                <Button variant="outline" size="sm">
                  Settings
                </Button>
              </RouterLink>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout with Sidebar */}
      <div className="flex h-[calc(100vh-80px)]">
        
        {/* Sidebar Navigation */}
        <div className="w-80 border-r border-border bg-card">
          <ScrollArea className="h-full">
            <div className="p-6">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Brain className="h-8 w-8 text-primary" />
                  <span className="text-xl font-bold text-foreground">AI Assistant</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your intelligent project management companion
                </p>
              </div>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="chat" className="flex items-center space-x-2">
                    <MessageSquare className="h-4 w-4" />
                    <span>AI Chat</span>
                  </TabsTrigger>
                  <TabsTrigger value="dashboard" className="flex items-center space-x-2">
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Overview</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="mt-6 space-y-4">
                {/* Quick Access to Presets */}
                <Card className="border-primary/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center justify-between text-primary text-base">
                      <div className="flex items-center space-x-2">
                        <Zap className="h-4 w-4" />
                        <span>AI Presets</span>
                      </div>
                      <RouterLink to="/presets">
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <ArrowRight className="h-3 w-3" />
                        </Button>
                      </RouterLink>
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Quick access to your saved prompt presets
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" className="w-full justify-start text-xs" size="sm" onClick={() => usePreset("Prepare a summary for my daily standup. Include tasks I completed yesterday, what I'm working on today, and any blockers I'm facing.")}>
                      <Zap className="h-3 w-3 mr-2" />
                      Daily Standup Prep
                    </Button>
                    <Button variant="outline" className="w-full justify-start text-xs" size="sm" onClick={() => usePreset("Generate a weekly project report for {selectedProject}. Include progress against goals, key accomplishments, upcoming milestones, and any new risks or issues.")}>
                      <Zap className="h-3 w-3 mr-2" />
                      Weekly Project Report
                    </Button>
                    <RouterLink to="/presets">
                      <Button variant="ghost" className="w-full justify-center text-xs" size="sm">
                        View All Presets →
                      </Button>
                    </RouterLink>
                  </CardContent>
                </Card>

                {/* AI Suggestions with Preset Prompts */}
                <Card className="border-primary/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center space-x-2 text-primary text-base">
                      <Sparkles className="h-4 w-4" />
                      <span>Smart Actions</span>
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Click to review and execute AI actions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {aiSuggestions.slice(0, 3).map((suggestion, index) => (
                      <div key={index} className="p-3 rounded-lg border border-border hover:border-primary/50 transition-colors bg-gradient-to-r from-primary/5 to-transparent">
                        <div className="flex items-start space-x-2">
                          <span className="text-sm">{suggestion.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-foreground mb-1">{suggestion.title}</div>
                            <div className="text-xs text-muted-foreground mb-2 line-clamp-2">{suggestion.message}</div>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="text-xs h-6 border-primary/30 hover:bg-primary/10 transition-colors"
                              onClick={() => showConfirmation(suggestion)}
                            >
                              <Zap className="h-3 w-3 mr-1" />
                              {suggestion.action}
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          
          {/* AI Chat View */}
          {activeTab === "chat" && (
            <div className="flex-1 flex flex-col">
              <div className="p-6 border-b border-border">
                <h1 className="text-2xl font-bold text-foreground">AI Conversation</h1>
                <p className="text-muted-foreground">
                  Ask me anything about <span className="text-primary font-medium">{selectedProject}</span> or your other projects
                </p>
              </div>
              
              <div className="flex-1 flex flex-col">
                <ScrollArea className="flex-1 p-6">
                  <div className="max-w-4xl mx-auto space-y-6">
                    {chatMessages.map((msg, index) => (
                      <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] ${msg.type === 'user' ? 'order-2' : 'order-1'}`}>
                          {msg.type === 'ai' && (
                            <div className="flex items-center space-x-2 mb-2">
                              <Brain className="h-4 w-4 text-primary" />
                              <span className="text-sm font-medium text-primary">Pim</span>
                              <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                            </div>
                          )}
                          <div className={`p-4 rounded-xl text-sm ${
                            msg.type === 'user' 
                              ? 'bg-primary text-primary-foreground ml-auto' 
                              : 'bg-accent/50 text-foreground border border-border'
                          }`}>
                            <div className="whitespace-pre-line">{msg.message}</div>
                          </div>
                          
                          {/* Sources Section */}
                          {msg.type === 'ai' && msg.sources && (
                            <div className="mt-3">
                              <Collapsible 
                                open={expandedSources[index]} 
                                onOpenChange={() => toggleSources(index)}
                              >
                                <CollapsibleTrigger asChild>
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="text-xs text-muted-foreground hover:text-foreground h-auto p-1"
                                  >
                                    <FileText className="h-3 w-3 mr-1" />
                                    View Sources ({msg.sources.length})
                                    <ChevronUp className={`h-3 w-3 ml-1 transition-transform ${
                                      expandedSources[index] ? 'rotate-180' : ''
                                    }`} />
                                  </Button>
                                </CollapsibleTrigger>
                                <CollapsibleContent className="mt-2">
                                  <div className="bg-accent/20 rounded-lg p-3 space-y-2">
                                    {msg.sources.map((source, sourceIndex) => (
                                      <div key={sourceIndex} className="flex items-start space-x-2 text-xs">
                                        <Badge variant="outline" className="text-xs">
                                          {source.type}
                                        </Badge>
                                        <div className="flex-1 min-w-0">
                                          <div className="font-medium text-foreground">{source.title}</div>
                                          <div className="text-muted-foreground flex items-center space-x-1">
                                            <span className="font-mono text-xs bg-accent/30 px-1 rounded">
                                              {source.location}
                                            </span>
                                            <ExternalLink className="h-3 w-3" />
                                          </div>
                                          <div className="text-muted-foreground mt-1">{source.relevance}</div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </CollapsibleContent>
                              </Collapsible>
                            </div>
                          )}
                          
                          {msg.type === 'user' && (
                            <div className="text-xs text-muted-foreground text-right mt-1">{msg.timestamp}</div>
                          )}
                        </div>
                      </div>
                    ))}
                    
                    {/* Typing Indicator */}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="max-w-[85%]">
                          <div className="flex items-center space-x-2 mb-2">
                            <Brain className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium text-primary">AI Assistant</span>
                            <span className="text-xs text-muted-foreground">typing...</span>
                          </div>
                          <div className="p-4 rounded-xl bg-accent/50 border border-border">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
                
                <div className="p-6 border-t border-border bg-card/50">
                  <div className="max-w-4xl mx-auto">
                    <div className="flex space-x-3">
                      <Input
                        placeholder="Ask me to analyze projects, create timelines, detect blockers..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage(newMessage)}
                        className="flex-1 text-base"
                        disabled={isTyping}
                      />
                      <Button 
                        onClick={() => sendMessage(newMessage)} 
                        size="lg" 
                        className="px-6 bg-secondary"
                        disabled={isTyping}
                      >
                        <Send className="h-5 w-5 mr-2" />
                        Send
                      </Button>
                    </div>
                    <div className="flex items-center space-x-4 mt-3 text-xs text-muted-foreground">
                      <span>💡 Try: "What should I prioritize today?"</span>
                      <span>📊 "Analyze team performance"</span>
                      <span>⚡ "Create action plan for Project Alpha"</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Dashboard Overview */}
          {activeTab === "dashboard" && (
            <div className="flex-1 overflow-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">Project Dashboard</h1>
                    <p className="text-muted-foreground">
                      Overview of <span className="text-primary font-medium">{selectedProject}</span> and your projects
                    </p>
                  </div>
                  
                  {/* Quick Assistant Button */}
                  <Button 
                    onClick={() => setQuickChatOpen(true)}
                    className="flex items-center space-x-2 bg-secondary"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Quick Assistant</span>
                  </Button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-5 w-5 text-brand-blue" />
                        <div>
                          <div className="text-2xl font-bold text-foreground">3</div>
                          <div className="text-sm text-muted-foreground">Meetings Today</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2">
                        <CheckSquare className="h-5 w-5 text-success" />
                        <div>
                          <div className="text-2xl font-bold text-foreground">12</div>
                          <div className="text-sm text-muted-foreground">Tasks Due</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2">
                        <AlertCircle className="h-5 w-5 text-warning" />
                        <div>
                          <div className="text-2xl font-bold text-foreground">5</div>
                          <div className="text-sm text-muted-foreground">Active Blockers</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        <div>
                          <div className="text-2xl font-bold text-foreground">87%</div>
                          <div className="text-sm text-muted-foreground">Team Velocity</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Main Dashboard Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  
                  {/* Priority Projects */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Target className="h-5 w-5" />
                        <span>Priority Projects</span>
                      </CardTitle>
                      <CardDescription>
                        AI-analyzed work breakdown and priority recommendations
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {priorityProjects.map((project, index) => (
                        <div key={index} className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-foreground">{project.name}</span>
                            <div className="flex items-center space-x-2">
                              <Badge className={
                                project.priority === 'high' 
                                  ? "bg-destructive/10 text-destructive border-destructive/20"
                                  : "bg-warning/10 text-warning border-warning/20"
                              }>
                                {project.priority === 'high' ? 'High Priority' : 'Medium Priority'}
                              </Badge>
                              
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                    <Info className="h-4 w-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>{project.name}</DialogTitle>
                                    <DialogDescription>
                                      AI-analyzed priority details and recommendations
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div>
                                      <h4 className="font-semibold text-foreground mb-2">Why {project.priority} priority?</h4>
                                      <p className="text-muted-foreground">{project.whyPriority}</p>
                                    </div>
                                    
                                    <div>
                                      <h4 className="font-semibold text-foreground mb-2">Business Impact</h4>
                                      <p className="text-muted-foreground">{project.impact}</p>
                                    </div>
                                    
                                    <div>
                                      <h4 className="font-semibold text-foreground mb-2">Key Risks</h4>
                                      <ul className="space-y-1">
                                        {project.risks.map((risk, riskIndex) => (
                                          <li key={riskIndex} className="text-muted-foreground flex items-center">
                                            <AlertCircle className="h-4 w-4 mr-2 text-warning" />
                                            {risk}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-4 p-4 bg-accent/20 rounded-lg">
                                      <div>
                                        <div className="text-sm text-muted-foreground">Deadline</div>
                                        <div className="font-medium">{project.deadline}</div>
                                      </div>
                                      <div>
                                        <div className="text-sm text-muted-foreground">Est. Time</div>
                                        <div className="font-medium">{project.estimatedHours}h remaining</div>
                                      </div>
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
                          </div>
                          <Progress value={project.progress} className="h-2" />
                          <div className="text-sm text-muted-foreground">
                            Deadline: {project.deadline} • Est. {project.estimatedHours}h remaining
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Meeting Preparation */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Calendar className="h-5 w-5" />
                        <span>AI Meeting Prep</span>
                      </CardTitle>
                      <CardDescription>
                        Smart agendas and preparation powered by AI
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {upcomingMeetings.map((meeting, index) => (
                          <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-border">
                            <div className="flex items-center space-x-3">
                              <div className={`w-3 h-3 rounded-full ${
                                meeting.status === 'ready' ? 'bg-success' : 'bg-warning'
                              }`} />
                              <div>
                                <div className="font-medium text-foreground">{meeting.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {meeting.time} • {meeting.attendees} attendees
                                </div>
                              </div>
                            </div>
                            <Button variant="outline" size="sm">
                              {meeting.status === 'ready' ? 'View Prep' : 'AI Prep'}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Active Blockers */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <AlertCircle className="h-5 w-5" />
                        <span>AI Blocker Detection</span>
                      </CardTitle>
                      <CardDescription>
                        Automatically identified project risks
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {blockers.map((blocker, index) => (
                          <div key={index} className="p-3 rounded-lg border border-border">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium text-foreground">{blocker.project}</span>
                              <Badge variant={
                                blocker.severity === 'high' ? 'destructive' : 
                                blocker.severity === 'medium' ? 'secondary' : 'outline'
                              } className="text-xs">
                                {blocker.severity}
                              </Badge>
                            </div>
                            <div className="text-xs text-muted-foreground">{blocker.issue}</div>
                          </div>
                        ))}
                      </div>
                      <RouterLink to="/analysis-report">
                        <Button variant="outline" className="w-full mt-4" size="sm">
                          AI Analysis Report
                        </Button>
                      </RouterLink>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button variant="outline" className="w-full justify-start" size="sm">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Generate Project Report
                      </Button>
                      <Button variant="outline" className="w-full justify-start" size="sm">
                        <Users className="h-4 w-4 mr-2" />
                        Analyze Team Performance
                      </Button>
                      <Button variant="outline" className="w-full justify-start" size="sm">
                        <Clock className="h-4 w-4 mr-2" />
                        Estimate New Project
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={confirmationOpen} onOpenChange={setConfirmationOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-warning" />
              <span>Confirm AI Action</span>
            </DialogTitle>
            <DialogDescription>
              Review the changes AI will make before proceeding. You can modify or cancel any action.
            </DialogDescription>
          </DialogHeader>
          
          {pendingAction && (
            <div className="space-y-4">
              <div className="p-4 bg-accent/20 rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">{pendingAction.icon} {pendingAction.title}</h4>
                <p className="text-sm text-muted-foreground">{pendingAction.message}</p>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Proposed Changes:</h4>
                {pendingAction.proposedChanges?.map((change, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 border border-border rounded-lg">
                    <Checkbox 
                      id={`change-${index}`} 
                      defaultChecked 
                      className="mt-1"
                    />
                    <div className="flex-1 min-w-0">
                      <label htmlFor={`change-${index}`} className="text-sm font-medium text-foreground cursor-pointer">
                        {change.action}
                      </label>
                      <p className="text-xs text-muted-foreground mt-1">{change.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant={
                          change.impact === 'high' ? 'destructive' : 
                          change.impact === 'medium' ? 'secondary' : 'outline'
                        } className="text-xs">
                          {change.impact} impact
                        </Badge>
                        <Badge variant={change.reversible ? 'outline' : 'secondary'} className="text-xs">
                          {change.reversible ? 'Reversible' : 'Permanent'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex space-x-3 pt-4">
                <Button onClick={executeAction} className="flex-1">
                  Execute Selected Changes
                </Button>
                <Button variant="outline" onClick={() => setConfirmationOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Apple Intelligence Style Quick Assistant */}
      <Dialog open={quickChatOpen} onOpenChange={closeQuickChat}>
        <DialogContent className="max-w-2xl max-h-[80vh] p-0 overflow-hidden">
          <DialogHeader className="p-6 border-b border-border bg-gradient-to-r from-primary/5 to-transparent">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <DialogTitle className="font-semibold text-foreground">Quick Assistant</DialogTitle>
                  <DialogDescription className="text-sm text-muted-foreground">Get instant answers about your projects</DialogDescription>
                </div>
              </div>
            </div>
          </DialogHeader>
          <div className="relative">

            {/* Content */}
            <div className="p-6 space-y-6">
              {!quickHasResponse ? (
                <>
                  {/* Input Section */}
                  <div className="space-y-4">
                    <Input
                      placeholder="Ask about projects, team workload, priorities, meetings..."
                      value={quickMessage}
                      onChange={(e) => setQuickMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendQuickMessage()}
                      className="text-base h-12 border-2 border-primary/20 focus:border-primary/40"
                      autoFocus
                      disabled={quickIsTyping}
                    />
                    
                    {/* Quick suggestion chips */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Project Alpha status?",
                          "What's my team workload?",
                          "Today's priorities?",
                          "Budget alerts?"
                        ].map((suggestion) => (
                          <Button
                            key={suggestion}
                            variant="outline"
                            size="sm"
                            className="text-xs h-7 bg-accent/50 hover:bg-accent"
                            onClick={() => {
                              setQuickMessage(suggestion);
                              sendQuickMessage();
                            }}
                            disabled={quickIsTyping}
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>

                      <div className="border-t border-border pt-2">
                        <div className="text-xs text-muted-foreground mb-2">⚡ Quick Presets:</div>
                        <div className="flex flex-wrap gap-2">
                          {[
                            { name: "Standup Prep", prompt: "Analyze my tasks completed yesterday, current blockers, and today's priorities for standup." },
                            { name: "Sprint Review", prompt: "Create a sprint summary with completed work, team performance, and next sprint recommendations." }
                          ].map((preset) => (
                            <Button
                              key={preset.name}
                              variant="outline"
                              size="sm"
                              className="text-xs h-7 bg-primary/5 hover:bg-primary/10 border-primary/20"
                              onClick={() => {
                                setQuickMessage(preset.prompt);
                                sendQuickMessage();
                              }}
                              disabled={quickIsTyping}
                            >
                              <Zap className="h-3 w-3 mr-1" />
                              {preset.name}
                            </Button>
                          ))}
                          <RouterLink to="/presets">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-xs h-7 text-primary"
                            >
                              + More Presets
                            </Button>
                          </RouterLink>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Typing indicator */}
                  {quickIsTyping && (
                    <div className="flex items-center space-x-3 p-4 bg-accent/20 rounded-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                      <span className="text-sm text-muted-foreground">Analyzing your request...</span>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {/* User Question */}
                  <div className="bg-primary/10 rounded-lg p-4 border-l-4 border-primary">
                    <div className="text-sm font-medium text-foreground mb-1">Your Question:</div>
                    <div className="text-sm text-muted-foreground">{quickMessage}</div>
                  </div>

                  {/* AI Response */}
                  <div className="bg-accent/20 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <Brain className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium text-primary">Quick Analysis</span>
                    </div>
                    <div className="text-sm text-foreground whitespace-pre-line leading-relaxed">
                      {quickResponse}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3 pt-4 border-t border-border">
                    <Button 
                      onClick={expandToFullChat}
                      className="flex-1 flex items-center space-x-2"
                    >
                      <Maximize2 className="h-4 w-4" />
                      <span>Continue in Full Chat</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={closeQuickChat}
                      className="flex items-center space-x-2"
                    >
                      <span>Done</span>
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
