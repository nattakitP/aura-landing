import { useState } from "react";
import { Brain, ArrowLeft, Plus, Trash2, Edit, Zap, Star, Copy, Play, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link as RouterLink, useNavigate } from "react-router-dom";

interface PromptPreset {
  id: string;
  name: string;
  description: string;
  prompt: string;
  category: "meeting" | "planning" | "analysis" | "reporting" | "other";
  isDefault: boolean;
  isFavorite: boolean;
  usageCount: number;
  tags: string[];
  lastUsed?: string;
}

export default function Presets() {
  const navigate = useNavigate();
  const [presets, setPresets] = useState<PromptPreset[]>([
    {
      id: "1",
      name: "Daily Standup Prep",
      description: "Generate talking points for daily standup meetings",
      prompt: "Analyze my tasks completed yesterday, current blockers, and today's priorities. Create concise talking points for our daily standup meeting including: 1) What I accomplished yesterday 2) What I'm working on today 3) Any blockers or help needed.",
      category: "meeting",
      isDefault: true,
      isFavorite: true,
      usageCount: 23,
      tags: ["standup", "daily", "team"],
      lastUsed: "2 hours ago"
    },
    {
      id: "2", 
      name: "Sprint Planning Analysis",
      description: "Comprehensive sprint planning with capacity analysis",
      prompt: "Review our team capacity, velocity from last sprint, and current backlog. Provide recommendations for sprint planning including: 1) Realistic story point estimates 2) Team member assignments 3) Risk assessment 4) Alternative scenarios if we're over/under capacity.",
      category: "planning",
      isDefault: true,
      isFavorite: false,
      usageCount: 15,
      tags: ["sprint", "planning", "capacity"],
      lastUsed: "1 day ago"
    },
    {
      id: "3",
      name: "Weekly Project Report", 
      description: "Generate comprehensive weekly project status",
      prompt: "Create a weekly project status report including: 1) Progress summary with key metrics 2) Completed milestones and deliverables 3) Upcoming deadlines and risks 4) Team performance insights 5) Budget and timeline status 6) Recommendations for next week.",
      category: "reporting",
      isDefault: true,
      isFavorite: true,
      usageCount: 31,
      tags: ["weekly", "report", "status"],
      lastUsed: "3 hours ago"
    },
    {
      id: "4",
      name: "Risk Assessment",
      description: "Identify and analyze project risks",
      prompt: "Perform a comprehensive risk assessment for current projects. Identify: 1) High-risk areas and dependencies 2) Mitigation strategies 3) Contingency plans 4) Early warning indicators 5) Resource requirements for risk management.",
      category: "analysis", 
      isDefault: false,
      isFavorite: false,
      usageCount: 8,
      tags: ["risk", "assessment", "analysis"],
      lastUsed: "5 days ago"
    },
    {
      id: "5",
      name: "Team Performance Review",
      description: "Analyze team productivity and identify improvements",
      prompt: "Analyze current team performance metrics including velocity, task completion rates, and workload distribution. Provide insights on: 1) Individual performance trends 2) Team collaboration patterns 3) Bottlenecks and blockers 4) Recommendations for improvement 5) Resource optimization suggestions.",
      category: "analysis",
      isDefault: false,
      isFavorite: true,
      usageCount: 12,
      tags: ["team", "performance", "metrics"],
      lastUsed: "Yesterday"
    },
    {
      id: "6",
      name: "Budget Variance Analysis",
      description: "Review project budgets and identify cost savings",
      prompt: "Analyze current project budgets and expenditures. Identify: 1) Areas of budget variance 2) Cost-saving opportunities 3) Resource allocation efficiency 4) ROI analysis for current investments 5) Recommendations for budget optimization.",
      category: "analysis",
      isDefault: false,
      isFavorite: false,
      usageCount: 6,
      tags: ["budget", "cost", "analysis"],
      lastUsed: "3 days ago"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [newPreset, setNewPreset] = useState({ 
    name: "", 
    description: "", 
    prompt: "", 
    category: "other",
    tags: ""
  });
  const [editingPreset, setEditingPreset] = useState<PromptPreset | null>(null);

  const categories = [
    { id: "all", name: "All Presets", count: presets.length },
    { id: "meeting", name: "Meeting", count: presets.filter(p => p.category === "meeting").length },
    { id: "planning", name: "Planning", count: presets.filter(p => p.category === "planning").length },
    { id: "analysis", name: "Analysis", count: presets.filter(p => p.category === "analysis").length },
    { id: "reporting", name: "Reporting", count: presets.filter(p => p.category === "reporting").length },
    { id: "other", name: "Other", count: presets.filter(p => p.category === "other").length }
  ];

  const filteredPresets = presets.filter(preset => {
    const matchesSearch = preset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         preset.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         preset.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || preset.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const favoritePresets = presets.filter(p => p.isFavorite);
  const mostUsedPresets = [...presets].sort((a, b) => b.usageCount - a.usageCount).slice(0, 3);

  const toggleFavorite = (id: string) => {
    setPresets(prev => prev.map(preset => 
      preset.id === id ? { ...preset, isFavorite: !preset.isFavorite } : preset
    ));
  };

  const usePreset = (preset: PromptPreset) => {
    // Update usage count
    setPresets(prev => prev.map(p =>
      p.id === preset.id
        ? { ...p, usageCount: p.usageCount + 1, lastUsed: "Just now" }
        : p
    ));

    // Navigate to main dashboard and trigger AI chat with preset
    navigate(`/?preset=${encodeURIComponent(preset.prompt)}&presetName=${encodeURIComponent(preset.name)}`);
  };

  const duplicatePreset = (preset: PromptPreset) => {
    const newPreset: PromptPreset = {
      ...preset,
      id: Date.now().toString(),
      name: `${preset.name} (Copy)`,
      isDefault: false,
      usageCount: 0,
      lastUsed: undefined
    };
    setPresets(prev => [...prev, newPreset]);
  };

  const addPreset = () => {
    if (!newPreset.name || !newPreset.prompt) return;
    
    const preset: PromptPreset = {
      id: Date.now().toString(),
      name: newPreset.name,
      description: newPreset.description,
      prompt: newPreset.prompt,
      category: newPreset.category as any,
      isDefault: false,
      isFavorite: false,
      usageCount: 0,
      tags: newPreset.tags.split(",").map(tag => tag.trim()).filter(Boolean)
    };
    
    setPresets(prev => [...prev, preset]);
    setNewPreset({ name: "", description: "", prompt: "", category: "other", tags: "" });
  };

  const deletePreset = (id: string) => {
    setPresets(prev => prev.filter(p => p.id !== id));
  };

  const updatePreset = (preset: PromptPreset) => {
    setPresets(prev => prev.map(p => p.id === preset.id ? preset : p));
    setEditingPreset(null);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "meeting": return "🗣️";
      case "planning": return "📋";
      case "analysis": return "📊";
      case "reporting": return "📈";
      default: return "⚡";
    }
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
                <Zap className="h-6 w-6 text-primary" />
                <h1 className="text-2xl font-bold text-foreground">AI Presets</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search presets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Preset
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Preset</DialogTitle>
                    <DialogDescription>
                      Build a reusable prompt preset for routine AI analysis tasks
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="preset-name">Preset Name</Label>
                      <Input
                        id="preset-name"
                        placeholder="Weekly Status Report"
                        value={newPreset.name}
                        onChange={(e) => setNewPreset(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="preset-desc">Description</Label>
                      <Input
                        id="preset-desc"
                        placeholder="Generate comprehensive weekly project status"
                        value={newPreset.description}
                        onChange={(e) => setNewPreset(prev => ({ ...prev, description: e.target.value }))}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="preset-category">Category</Label>
                        <select 
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                          value={newPreset.category}
                          onChange={(e) => setNewPreset(prev => ({ ...prev, category: e.target.value }))}
                        >
                          <option value="meeting">Meeting</option>
                          <option value="planning">Planning</option>
                          <option value="analysis">Analysis</option>
                          <option value="reporting">Reporting</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="preset-tags">Tags (comma separated)</Label>
                        <Input
                          id="preset-tags"
                          placeholder="standup, daily, team"
                          value={newPreset.tags}
                          onChange={(e) => setNewPreset(prev => ({ ...prev, tags: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="preset-prompt">Prompt Content</Label>
                      <Textarea
                        id="preset-prompt"
                        placeholder="Analyze my current projects and create a detailed report including..."
                        className="min-h-[120px]"
                        value={newPreset.prompt}
                        onChange={(e) => setNewPreset(prev => ({ ...prev, prompt: e.target.value }))}
                      />
                    </div>
                    <Button onClick={addPreset} className="w-full">
                      Create Preset
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="flex gap-8 h-[calc(100vh-200px)]">
          {/* Sidebar */}
          <div className="w-64">
            <ScrollArea className="h-full">
              <div className="space-y-6 pr-4">
                {/* Quick Access */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Quick Access</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-foreground">Favorites</div>
                      {favoritePresets.slice(0, 3).map((preset) => (
                        <Button
                          key={preset.id}
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start h-8 text-xs"
                          onClick={() => usePreset(preset)}
                        >
                          <Star className="h-3 w-3 mr-2 text-warning fill-current" />
                          {preset.name}
                        </Button>
                      ))}
                    </div>

                    <div className="space-y-1 pt-2 border-t border-border">
                      <div className="text-sm font-medium text-foreground">Most Used</div>
                      {mostUsedPresets.map((preset) => (
                        <Button
                          key={preset.id}
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start h-8 text-xs"
                          onClick={() => usePreset(preset)}
                        >
                          <span className="text-muted-foreground mr-2">{preset.usageCount}</span>
                          {preset.name}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Categories */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Categories</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1">
                    {categories.map((category) => (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.id ? "default" : "ghost"}
                        size="sm"
                        className={`w-full justify-between h-8`}
                        onClick={() => setSelectedCategory(category.id)}
                      >
                        <span className="flex items-center">
                          <span className="mr-2">
                            {category.id === "all" ? "📁" : getCategoryIcon(category.id)}
                          </span>
                          {category.name}
                        </span>
                        <Badge variant="outline" className={`text-xs ${selectedCategory == category.id ? "text-white":"text-black"}`}>
                          {category.count}
                        </Badge>
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="grid grid-cols-1 gap-4">
              {filteredPresets.map((preset) => (
                <Card key={preset.id} className="relative hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <span className="text-lg">{getCategoryIcon(preset.category)}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <CardTitle className="text-lg">{preset.name}</CardTitle>
                            {preset.isDefault && (
                              <Badge variant="outline" className="text-xs">Default</Badge>
                            )}
                            {preset.isFavorite && (
                              <Star className="h-4 w-4 text-warning fill-current" />
                            )}
                          </div>
                          <CardDescription>{preset.description}</CardDescription>
                          
                          {preset.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {preset.tags.map((tag) => (
                                <span key={tag} className="text-xs bg-muted/50 px-2 py-1 rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary" className="text-xs capitalize">
                          {preset.category}
                        </Badge>
                        <div className="text-xs text-muted-foreground text-right">
                          <div>Used {preset.usageCount} times</div>
                          {preset.lastUsed && <div>{preset.lastUsed}</div>}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="text-sm text-muted-foreground bg-accent/20 p-3 rounded-lg">
                      {preset.prompt.length > 200 
                        ? `${preset.prompt.substring(0, 200)}...` 
                        : preset.prompt
                      }
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-2">
                        <Button 
                          size="sm"
                          onClick={() => usePreset(preset)}
                          className="bg-primary hover:bg-primary/90"
                        >
                          <Play className="h-3 w-3 mr-1" />
                          Use Preset
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => duplicatePreset(preset)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => toggleFavorite(preset.id)}
                        >
                          <Star className={`h-3 w-3 ${preset.isFavorite ? 'text-warning fill-current' : ''}`} />
                        </Button>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => setEditingPreset(preset)}
                            >
                              <Edit className="h-3 w-3" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Edit Preset</DialogTitle>
                              <DialogDescription>
                                Modify the prompt preset
                              </DialogDescription>
                            </DialogHeader>
                            {editingPreset && (
                              <div className="space-y-4">
                                <div>
                                  <Label>Preset Name</Label>
                                  <Input
                                    value={editingPreset.name}
                                    onChange={(e) => setEditingPreset(prev => 
                                      prev ? { ...prev, name: e.target.value } : null
                                    )}
                                  />
                                </div>
                                <div>
                                  <Label>Description</Label>
                                  <Input
                                    value={editingPreset.description}
                                    onChange={(e) => setEditingPreset(prev => 
                                      prev ? { ...prev, description: e.target.value } : null
                                    )}
                                  />
                                </div>
                                <div>
                                  <Label>Prompt Content</Label>
                                  <Textarea
                                    className="min-h-[120px]"
                                    value={editingPreset.prompt}
                                    onChange={(e) => setEditingPreset(prev => 
                                      prev ? { ...prev, prompt: e.target.value } : null
                                    )}
                                  />
                                </div>
                                <div className="flex space-x-2">
                                  <Button onClick={() => updatePreset(editingPreset)} className="flex-1">
                                    Save Changes
                                  </Button>
                                  <Button variant="outline" onClick={() => setEditingPreset(null)}>
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        
                        {!preset.isDefault && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => deletePreset(preset.id)}
                          >
                            <Trash2 className="h-3 w-3 text-destructive" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {filteredPresets.length === 0 && (
              <div className="text-center py-12">
                <Zap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No presets found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchTerm ? "Try a different search term" : "Create your first preset to get started"}
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Preset
                    </Button>
                  </DialogTrigger>
                </Dialog>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
