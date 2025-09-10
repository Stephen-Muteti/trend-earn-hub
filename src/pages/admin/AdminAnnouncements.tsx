import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Plus, Send, Edit, Trash2, Pin, PinOff, 
  Megaphone, Calendar, Users, Eye 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const AdminAnnouncements = () => {
  const { toast } = useToast();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<any>(null);

  const [newAnnouncement, setNewAnnouncement] = useState({
    title: "",
    message: "",
    type: "info",
    isPinned: false,
    showBanner: false,
    targetAudience: "all"
  });

  const announcements = [
    {
      id: 1,
      title: "System Maintenance Scheduled",
      message: "We will be performing scheduled maintenance on Sunday, January 21st from 2:00 AM to 4:00 AM EAT. During this time, the platform may be temporarily unavailable.",
      type: "warning",
      isPinned: true,
      showBanner: true,
      targetAudience: "all",
      createdAt: "2024-01-15 10:30",
      views: 1245,
      status: "active"
    },
    {
      id: 2,
      title: "New Premium Features Available",
      message: "Exciting news! We've launched new premium features including enhanced analytics, priority support, and exclusive earning opportunities. Upgrade your account today!",
      type: "success",
      isPinned: false,
      showBanner: false,
      targetAudience: "premium",
      createdAt: "2024-01-14 15:45",
      views: 892,
      status: "active"
    },
    {
      id: 3,
      title: "Updated Terms of Service",
      message: "We have updated our Terms of Service and Privacy Policy. Please review the changes which will take effect on February 1st, 2024.",
      type: "info",
      isPinned: false,
      showBanner: false,
      targetAudience: "all",
      createdAt: "2024-01-13 09:15",
      views: 2156,
      status: "active"
    },
    {
      id: 4,
      title: "Holiday Bonus Campaign",
      message: "Celebrate the holidays with us! Earn double tokens on all tasks completed between December 20th - January 5th. Don't miss out!",
      type: "success",
      isPinned: false,
      showBanner: false,
      targetAudience: "all",
      createdAt: "2024-01-12 12:00",
      views: 3421,
      status: "expired"
    },
    {
      id: 5,
      title: "Security Enhancement Notice",
      message: "We've implemented additional security measures including two-factor authentication. We strongly recommend enabling 2FA for your account protection.",
      type: "warning",
      isPinned: false,
      showBanner: false,
      targetAudience: "all",
      createdAt: "2024-01-10 14:20",
      views: 1876,
      status: "active"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-secondary/10 text-secondary border-secondary/20";
      case "warning":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      case "error":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "info":
      default:
        return "bg-primary/10 text-primary border-primary/20";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-secondary/10 text-secondary border-secondary/20";
      case "expired":
        return "bg-muted text-muted-foreground border-muted";
      case "draft":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      default:
        return "";
    }
  };

  const handleCreateAnnouncement = () => {
    if (!newAnnouncement.title || !newAnnouncement.message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Announcement Created",
      description: "Your announcement has been published successfully",
    });
    
    setNewAnnouncement({
      title: "",
      message: "",
      type: "info",
      isPinned: false,
      showBanner: false,
      targetAudience: "all"
    });
    setIsAddModalOpen(false);
  };

  const handleTogglePin = (id: number) => {
    toast({
      title: "Announcement Updated",
      description: "Pin status has been updated",
    });
  };

  const handleDeleteAnnouncement = (id: number) => {
    toast({
      title: "Announcement Deleted",
      description: "The announcement has been removed",
    });
  };

  const handleSendToUsers = (id: number) => {
    toast({
      title: "Notification Sent",
      description: "Push notification sent to all targeted users",
    });
  };

  const totalViews = announcements.reduce((sum, ann) => sum + ann.views, 0);
  const activeAnnouncements = announcements.filter(ann => ann.status === "active").length;
  const pinnedAnnouncements = announcements.filter(ann => ann.isPinned).length;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Announcements & Notifications</h1>
            <p className="text-muted-foreground">Create and manage platform-wide announcements</p>
          </div>
          
          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button variant="gradient" className="gap-2">
                <Plus className="h-4 w-4" />
                Create Announcement
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Announcement</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Announcement Title *</Label>
                  <Input
                    id="title"
                    placeholder="Enter announcement title"
                    value={newAnnouncement.title}
                    onChange={(e) => setNewAnnouncement(prev => ({
                      ...prev,
                      title: e.target.value
                    }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="message">Message Content *</Label>
                  <Textarea
                    id="message"
                    placeholder="Enter your announcement message..."
                    value={newAnnouncement.message}
                    onChange={(e) => setNewAnnouncement(prev => ({
                      ...prev,
                      message: e.target.value
                    }))}
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Announcement Type</Label>
                    <Select 
                      value={newAnnouncement.type} 
                      onValueChange={(value) => setNewAnnouncement(prev => ({
                        ...prev,
                        type: value
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="info">Info</SelectItem>
                        <SelectItem value="success">Success</SelectItem>
                        <SelectItem value="warning">Warning</SelectItem>
                        <SelectItem value="error">Error</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="audience">Target Audience</Label>
                    <Select 
                      value={newAnnouncement.targetAudience} 
                      onValueChange={(value) => setNewAnnouncement(prev => ({
                        ...prev,
                        targetAudience: value
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Users</SelectItem>
                        <SelectItem value="premium">Premium Users</SelectItem>
                        <SelectItem value="basic">Basic Users</SelectItem>
                        <SelectItem value="marketers">Marketers Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                  <div>
                    <Label>Pin to Dashboard</Label>
                    <p className="text-xs text-muted-foreground">
                      Show at the top of user dashboards
                    </p>
                  </div>
                  <Switch
                    checked={newAnnouncement.isPinned}
                    onCheckedChange={(checked) => setNewAnnouncement(prev => ({
                      ...prev,
                      isPinned: checked
                    }))}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                  <div>
                    <Label>Show as Banner</Label>
                    <p className="text-xs text-muted-foreground">
                      Display as a prominent banner message
                    </p>
                  </div>
                  <Switch
                    checked={newAnnouncement.showBanner}
                    onCheckedChange={(checked) => setNewAnnouncement(prev => ({
                      ...prev,
                      showBanner: checked
                    }))}
                  />
                </div>

                <Button onClick={handleCreateAnnouncement} className="w-full">
                  Publish Announcement
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Announcements</p>
                <p className="text-2xl font-bold">{announcements.length}</p>
              </div>
              <Megaphone className="h-8 w-8 text-primary" />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold text-secondary">{activeAnnouncements}</p>
              </div>
              <Eye className="h-8 w-8 text-secondary" />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pinned</p>
                <p className="text-2xl font-bold text-accent">{pinnedAnnouncements}</p>
              </div>
              <Pin className="h-8 w-8 text-accent" />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Views</p>
                <p className="text-2xl font-bold">{totalViews.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </Card>
        </div>

        {/* Announcements List */}
        <Card className="p-6">
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="border border-border rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">{announcement.title}</h3>
                      {announcement.isPinned && <Pin className="h-4 w-4 text-accent" />}
                      {announcement.showBanner && <Badge variant="outline">Banner</Badge>}
                    </div>
                    
                    <p className="text-muted-foreground mb-3 leading-relaxed">
                      {announcement.message}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={getTypeColor(announcement.type)}>
                        {announcement.type.toUpperCase()}
                      </Badge>
                      <Badge className={getStatusColor(announcement.status)}>
                        {announcement.status}
                      </Badge>
                      <Badge variant="outline">
                        {announcement.targetAudience === "all" ? "All Users" : 
                         announcement.targetAudience.charAt(0).toUpperCase() + announcement.targetAudience.slice(1)}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {announcement.createdAt}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Eye className="h-3 w-3" />
                        {announcement.views.toLocaleString()} views
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleSendToUsers(announcement.id)}
                      title="Send Push Notification"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleTogglePin(announcement.id)}
                      title={announcement.isPinned ? "Unpin" : "Pin"}
                    >
                      {announcement.isPinned ? 
                        <PinOff className="h-4 w-4" /> : 
                        <Pin className="h-4 w-4" />
                      }
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setEditingAnnouncement(announcement)}
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteAnnouncement(announcement.id)}
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminAnnouncements;