import { useState, useEffect } from "react";
import { Brain, ArrowLeft, Database, Key, Link, Check, X, Plus, Trash2, Edit, Settings as SettingsIcon, Zap, FileText, Calendar } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Link as RouterLink } from "react-router-dom";

interface DataSource {
  id: string;
  name: string;
  type: "jira" | "trello" | "calendar" | "slack" | "github" | "notion";
  status: "connected" | "disconnected" | "error";
  url?: string;
  lastSync?: string;
  config: {
    apiKey?: string;
    username?: string;
    workspace?: string;
    board?: string;
  };
}



export default function Settings() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'datasources';

  const [dataSources, setDataSources] = useState<DataSource[]>([
    {
      id: "1",
      name: "Project Management",
      type: "jira",
      status: "connected",
      url: "https://company.atlassian.net",
      lastSync: "2 minutes ago",
      config: { username: "john@company.com", workspace: "PROJ" }
    },
    {
      id: "2", 
      name: "Team Board",
      type: "trello",
      status: "connected",
      url: "https://trello.com/b/abc123",
      lastSync: "5 minutes ago",
      config: { workspace: "Company Team", board: "Sprint Board" }
    },
    {
      id: "3",
      name: "Google Calendar",
      type: "calendar", 
      status: "connected",
      lastSync: "1 minute ago",
      config: {}
    },
    {
      id: "4",
      name: "Development Repos",
      type: "github",
      status: "error",
      config: { username: "company-dev" }
    }
  ]);

  const [newDataSource, setNewDataSource] = useState({ name: "", type: "jira", url: "", apiKey: "" });

  const getDataSourceIcon = (type: string) => {
    switch (type) {
      case "jira":
        return (
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">J</span>
          </div>
        );
      case "trello":
        return (
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">T</span>
          </div>
        );
      case "calendar":
        return (
          <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
            <Calendar className="h-4 w-4 text-white" />
          </div>
        );
      case "slack":
        return (
          <div className="w-8 h-8 bg-purple-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
        );
      case "github":
        return (
          <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">G</span>
          </div>
        );
      case "notion":
        return (
          <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
        );
      default:
        return (
          <div className="w-8 h-8 bg-muted rounded flex items-center justify-center">
            <Link className="h-4 w-4 text-muted-foreground" />
          </div>
        );
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected": return "bg-success/10 text-success border-success/20";
      case "error": return "bg-destructive/10 text-destructive border-destructive/20";
      default: return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  const connectDataSource = (id: string) => {
    setDataSources(prev => prev.map(ds => 
      ds.id === id ? { ...ds, status: "connected" as const, lastSync: "Just now" } : ds
    ));
  };

  const disconnectDataSource = (id: string) => {
    setDataSources(prev => prev.map(ds => 
      ds.id === id ? { ...ds, status: "disconnected" as const } : ds
    ));
  };

  const addDataSource = () => {
    if (!newDataSource.name || !newDataSource.url) return;
    
    const newDS: DataSource = {
      id: Date.now().toString(),
      name: newDataSource.name,
      type: newDataSource.type as any,
      status: "connected",
      url: newDataSource.url,
      lastSync: "Just now",
      config: { apiKey: newDataSource.apiKey }
    };
    
    setDataSources(prev => [...prev, newDS]);
    setNewDataSource({ name: "", type: "jira", url: "", apiKey: "" });
  };



  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center space-x-4">
            <RouterLink to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </RouterLink>
            <div className="flex items-center space-x-2">
              <SettingsIcon className="h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Settings</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue={initialTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="datasources">Data Sources</TabsTrigger>
            <TabsTrigger value="general">General</TabsTrigger>
          </TabsList>

          {/* Data Sources Tab */}
          <TabsContent value="datasources" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Data Sources</h2>
                <p className="text-muted-foreground">Manage connections to your project management tools</p>
              </div>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Data Source
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Data Source</DialogTitle>
                    <DialogDescription>
                      Connect a new tool to import project data and enable AI analysis
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="ds-name">Name</Label>
                      <Input
                        id="ds-name"
                        placeholder="My Project Board"
                        value={newDataSource.name}
                        onChange={(e) => setNewDataSource(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="ds-type">Type</Label>
                      <select 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={newDataSource.type}
                        onChange={(e) => setNewDataSource(prev => ({ ...prev, type: e.target.value }))}
                      >
                        <option value="jira">Jira</option>
                        <option value="trello">Trello</option>
                        <option value="calendar">Google Calendar</option>
                        <option value="slack">Slack</option>
                        <option value="github">GitHub</option>
                        <option value="notion">Notion</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="ds-url">URL</Label>
                      <Input
                        id="ds-url"
                        placeholder="https://company.atlassian.net"
                        value={newDataSource.url}
                        onChange={(e) => setNewDataSource(prev => ({ ...prev, url: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="ds-key">API Key</Label>
                      <Input
                        id="ds-key"
                        type="password"
                        placeholder="Your API key"
                        value={newDataSource.apiKey}
                        onChange={(e) => setNewDataSource(prev => ({ ...prev, apiKey: e.target.value }))}
                      />
                    </div>
                    <Button onClick={addDataSource} className="w-full">
                      Connect Data Source
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dataSources.map((ds) => (
                <Card key={ds.id} className="relative">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        {getDataSourceIcon(ds.type)}
                        <div>
                          <CardTitle className="text-base">{ds.name}</CardTitle>
                          <CardDescription className="capitalize">{ds.type}</CardDescription>
                        </div>
                      </div>
                      <Badge className={getStatusColor(ds.status)}>
                        {ds.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {ds.url && (
                      <div className="text-sm text-muted-foreground">
                        <Link className="h-3 w-3 inline mr-1" />
                        {ds.url}
                      </div>
                    )}
                    
                    {ds.lastSync && (
                      <div className="text-sm text-muted-foreground">
                        Last sync: {ds.lastSync}
                      </div>
                    )}
                    
                    <div className="flex space-x-2">
                      {ds.status === "connected" ? (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => disconnectDataSource(ds.id)}
                        >
                          <X className="h-3 w-3 mr-1" />
                          Disconnect
                        </Button>
                      ) : (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => connectDataSource(ds.id)}
                        >
                          <Link className="h-3 w-3 mr-1" />
                          Connect
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        <SettingsIcon className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>



          {/* General Settings Tab */}
          <TabsContent value="general" className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">General Settings</h2>
              <p className="text-muted-foreground">Configure your AI assistant preferences</p>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>AI Assistant Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base">Proactive Suggestions</Label>
                      <p className="text-sm text-muted-foreground">Get AI suggestions based on project activity</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base">Meeting Prep Automation</Label>
                      <p className="text-sm text-muted-foreground">Automatically prepare meeting agendas</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base">Real-time Blocker Detection</Label>
                      <p className="text-sm text-muted-foreground">Monitor projects for potential issues</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base">Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive important updates via email</p>
                    </div>
                    <Switch />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base">Slack Integration</Label>
                      <p className="text-sm text-muted-foreground">Send alerts to Slack channels</p>
                    </div>
                    <Switch />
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
