import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, Search, Edit, Pause, Play, Mail, 
  Copy, ExternalLink, Filter, Download 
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const AdminMarketers = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const marketers = [
    { 
      id: 1, 
      name: "Alice Cooper", 
      email: "alice@example.com", 
      balance: 45000, 
      status: "active", 
      dateJoined: "2024-01-15", 
      referralLink: "https://trendgrid.com/ref/alice123",
      referrals: 28,
      totalEarnings: 65000
    },
    { 
      id: 2, 
      name: "Bob Miller", 
      email: "bob@example.com", 
      balance: 38500, 
      status: "active", 
      dateJoined: "2024-01-10", 
      referralLink: "https://trendgrid.com/ref/bob456",
      referrals: 22,
      totalEarnings: 52000
    },
    { 
      id: 3, 
      name: "Charlie Davis", 
      email: "charlie@example.com", 
      balance: 32100, 
      status: "suspended", 
      dateJoined: "2024-01-08", 
      referralLink: "https://trendgrid.com/ref/charlie789",
      referrals: 19,
      totalEarnings: 41000
    },
    { 
      id: 4, 
      name: "Diana Ross", 
      email: "diana@example.com", 
      balance: 28900, 
      status: "active", 
      dateJoined: "2024-01-05", 
      referralLink: "https://trendgrid.com/ref/diana101",
      referrals: 16,
      totalEarnings: 38500
    },
    { 
      id: 5, 
      name: "Eva Green", 
      email: "eva@example.com", 
      balance: 15200, 
      status: "inactive", 
      dateJoined: "2024-01-01", 
      referralLink: "https://trendgrid.com/ref/eva202",
      referrals: 8,
      totalEarnings: 22000
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-secondary/10 text-secondary border-secondary/20">Active</Badge>;
      case "inactive":
        return <Badge className="bg-muted text-muted-foreground border-muted">Inactive</Badge>;
      case "suspended":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Suspended</Badge>;
      default:
        return null;
    }
  };

  const handleCopyLink = (link: string) => {
    navigator.clipboard.writeText(link);
    toast({
      title: "Link Copied",
      description: "Referral link copied to clipboard",
    });
  };

  const handleToggleStatus = (id: number, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "suspended" : "active";
    toast({
      title: "Status Updated",
      description: `Marketer ${newStatus === "active" ? "activated" : "suspended"} successfully`,
    });
  };

  const handleAddMarketer = () => {
    toast({
      title: "Marketer Added",
      description: "New marketer has been added successfully",
    });
    setIsAddModalOpen(false);
  };

  const filteredMarketers = marketers.filter(marketer => {
    const matchesSearch = marketer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         marketer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || marketer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Marketers Management</h1>
            <p className="text-muted-foreground">Manage affiliate marketers and their performance</p>
          </div>
          
          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button variant="gradient" className="gap-2">
                <Plus className="h-4 w-4" />
                Add New Marketer
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Marketer</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Enter marketer's name" />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="Enter email address" />
                </div>
                <div>
                  <Label htmlFor="balance">Initial Balance</Label>
                  <Input id="balance" type="number" placeholder="0" />
                </div>
                <div>
                  <Label htmlFor="referral">Referral Code</Label>
                  <Input id="referral" placeholder="Auto-generated or custom" />
                </div>
                <Button onClick={handleAddMarketer} className="w-full">
                  Add Marketer
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <Card className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search marketers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{marketers.length}</p>
              <p className="text-sm text-muted-foreground">Total Marketers</p>
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-secondary">
                {marketers.filter(m => m.status === "active").length}
              </p>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">
                {marketers.reduce((sum, m) => sum + m.referrals, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Total Referrals</p>
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">
                KES {marketers.reduce((sum, m) => sum + m.balance, 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Total Balance</p>
            </div>
          </Card>
        </div>

        {/* Marketers Table */}
        <Card className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2">ID</th>
                  <th className="text-left py-3 px-2">Name</th>
                  <th className="text-left py-3 px-2">Email</th>
                  <th className="text-left py-3 px-2">Balance</th>
                  <th className="text-left py-3 px-2">Referrals</th>
                  <th className="text-left py-3 px-2">Status</th>
                  <th className="text-left py-3 px-2">Date Joined</th>
                  <th className="text-left py-3 px-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMarketers.map((marketer) => (
                  <tr key={marketer.id} className="border-b hover:bg-muted/50 transition-colors">
                    <td className="py-4 px-2 font-medium">#{marketer.id}</td>
                    <td className="py-4 px-2">
                      <div className="font-medium">{marketer.name}</div>
                    </td>
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">{marketer.email}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => window.open(`mailto:${marketer.email}`)}
                        >
                          <Mail className="h-3 w-3" />
                        </Button>
                      </div>
                    </td>
                    <td className="py-4 px-2">
                      <span className="font-semibold">KES {marketer.balance.toLocaleString()}</span>
                    </td>
                    <td className="py-4 px-2">
                      <Badge variant="outline">{marketer.referrals}</Badge>
                    </td>
                    <td className="py-4 px-2">
                      {getStatusBadge(marketer.status)}
                    </td>
                    <td className="py-4 px-2 text-muted-foreground">{marketer.dateJoined}</td>
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleToggleStatus(marketer.id, marketer.status)}
                        >
                          {marketer.status === "active" ? 
                            <Pause className="h-4 w-4" /> : 
                            <Play className="h-4 w-4" />
                          }
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleCopyLink(marketer.referralLink)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => window.open(marketer.referralLink, '_blank')}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminMarketers;