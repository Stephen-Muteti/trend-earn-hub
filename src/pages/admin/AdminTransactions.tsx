import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, Filter, Download, ArrowUpRight, ArrowDownLeft, 
  DollarSign, Calendar, CheckCircle, XCircle, AlertCircle,
  Eye, Edit, Clock
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const AdminTransactions = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");

  const transactions = [
    { 
      id: "TXN001", 
      user: "Alice Cooper", 
      type: "deposit", 
      amount: 15000, 
      status: "completed", 
      date: "2024-01-15", 
      time: "14:30",
      method: "M-Pesa",
      reference: "NEI4XNXNEI"
    },
    { 
      id: "TXN002", 
      user: "Bob Miller", 
      type: "withdrawal", 
      amount: 8500, 
      status: "pending", 
      date: "2024-01-15", 
      time: "12:15",
      method: "Bank Transfer",
      reference: "BT2024001"
    },
    { 
      id: "TXN003", 
      user: "Charlie Davis", 
      type: "deposit", 
      amount: 25000, 
      status: "completed", 
      date: "2024-01-14", 
      time: "09:45",
      method: "Bank Transfer",
      reference: "BT2024002"
    },
    { 
      id: "TXN004", 
      user: "Diana Ross", 
      type: "withdrawal", 
      amount: 3200, 
      status: "failed", 
      date: "2024-01-14", 
      time: "16:20",
      method: "M-Pesa",
      reference: "FAILED001"
    },
    { 
      id: "TXN005", 
      user: "Eva Green", 
      type: "deposit", 
      amount: 5500, 
      status: "pending", 
      date: "2024-01-13", 
      time: "11:30",
      method: "M-Pesa",
      reference: "PENDING001"
    },
    { 
      id: "TXN006", 
      user: "Frank Wilson", 
      type: "withdrawal", 
      amount: 12000, 
      status: "completed", 
      date: "2024-01-13", 
      time: "08:15",
      method: "Bank Transfer",
      reference: "BT2024003"
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-secondary" />;
      case "pending":
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-destructive" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-secondary/10 text-secondary border-secondary/20">🟢 Completed</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">🟡 Pending</Badge>;
      case "failed":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">🔴 Failed</Badge>;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "deposit":
        return <ArrowDownLeft className="h-4 w-4 text-primary" />;
      case "withdrawal":
        return <ArrowUpRight className="h-4 w-4 text-secondary" />;
      default:
        return <DollarSign className="h-4 w-4 text-accent" />;
    }
  };

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Transaction data is being exported to CSV",
    });
  };

  const handleUpdateStatus = (id: string, newStatus: string) => {
    toast({
      title: "Status Updated",
      description: `Transaction ${id} status changed to ${newStatus}`,
    });
  };

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter;
    const matchesType = typeFilter === "all" || transaction.type === typeFilter;
    const matchesDate = dateFilter === "all" || 
      (dateFilter === "today" && transaction.date === "2024-01-15") ||
      (dateFilter === "week" && ["2024-01-15", "2024-01-14", "2024-01-13"].includes(transaction.date));
    
    return matchesSearch && matchesStatus && matchesType && matchesDate;
  });

  const totalStats = {
    totalAmount: transactions.reduce((sum, t) => sum + t.amount, 0),
    totalDeposits: transactions.filter(t => t.type === "deposit").reduce((sum, t) => sum + t.amount, 0),
    totalWithdrawals: transactions.filter(t => t.type === "withdrawal").reduce((sum, t) => sum + t.amount, 0),
    pendingCount: transactions.filter(t => t.status === "pending").length,
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Transactions Management</h1>
            <p className="text-muted-foreground">Monitor and manage all platform transactions</p>
          </div>
          <Button variant="gradient" onClick={handleExport} className="gap-2">
            <Download className="h-4 w-4" />
            Export CSV/PDF
          </Button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Volume</p>
                <p className="text-2xl font-bold">KES {totalStats.totalAmount.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Deposits</p>
                <p className="text-2xl font-bold text-primary">KES {totalStats.totalDeposits.toLocaleString()}</p>
              </div>
              <ArrowDownLeft className="h-8 w-8 text-primary" />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Withdrawals</p>
                <p className="text-2xl font-bold text-secondary">KES {totalStats.totalWithdrawals.toLocaleString()}</p>
              </div>
              <ArrowUpRight className="h-8 w-8 text-secondary" />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{totalStats.pendingCount}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-600" />
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by ID, user, or reference..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="completed">🟢 Completed</SelectItem>
                <SelectItem value="pending">🟡 Pending</SelectItem>
                <SelectItem value="failed">🔴 Failed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="deposit">Deposits</SelectItem>
                <SelectItem value="withdrawal">Withdrawals</SelectItem>
              </SelectContent>
            </Select>

            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-48">
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Transactions Table */}
        <Card className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2">ID</th>
                  <th className="text-left py-3 px-2">User</th>
                  <th className="text-left py-3 px-2">Type</th>
                  <th className="text-left py-3 px-2">Amount</th>
                  <th className="text-left py-3 px-2">Method</th>
                  <th className="text-left py-3 px-2">Status</th>
                  <th className="text-left py-3 px-2">Date</th>
                  <th className="text-left py-3 px-2">Reference</th>
                  <th className="text-left py-3 px-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b hover:bg-muted/50 transition-colors">
                    <td className="py-4 px-2 font-medium">{transaction.id}</td>
                    <td className="py-4 px-2">{transaction.user}</td>
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(transaction.type)}
                        <span className="capitalize font-medium">{transaction.type}</span>
                      </div>
                    </td>
                    <td className="py-4 px-2">
                      <span className={`font-semibold ${
                        transaction.type === "withdrawal" ? "text-destructive" : "text-primary"
                      }`}>
                        {transaction.type === "withdrawal" ? "-" : "+"}
                        KES {transaction.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 px-2 text-muted-foreground">{transaction.method}</td>
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(transaction.status)}
                        {getStatusBadge(transaction.status)}
                      </div>
                    </td>
                    <td className="py-4 px-2">
                      <div className="text-muted-foreground">
                        <div>{transaction.date}</div>
                        <div className="flex items-center gap-1 text-xs">
                          <Clock className="h-3 w-3" />
                          {transaction.time}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-2 font-mono text-sm">{transaction.reference}</td>
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-1">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Transaction Details</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="font-medium">Transaction ID</label>
                                  <p className="text-muted-foreground">{transaction.id}</p>
                                </div>
                                <div>
                                  <label className="font-medium">User</label>
                                  <p className="text-muted-foreground">{transaction.user}</p>
                                </div>
                                <div>
                                  <label className="font-medium">Amount</label>
                                  <p className="text-muted-foreground">KES {transaction.amount.toLocaleString()}</p>
                                </div>
                                <div>
                                  <label className="font-medium">Status</label>
                                  <p className="text-muted-foreground">{transaction.status}</p>
                                </div>
                                <div>
                                  <label className="font-medium">Method</label>
                                  <p className="text-muted-foreground">{transaction.method}</p>
                                </div>
                                <div>
                                  <label className="font-medium">Reference</label>
                                  <p className="text-muted-foreground font-mono">{transaction.reference}</p>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button 
                                  variant="outline" 
                                  onClick={() => handleUpdateStatus(transaction.id, "completed")}
                                  disabled={transaction.status === "completed"}
                                >
                                  Mark Completed
                                </Button>
                                <Button 
                                  variant="outline" 
                                  onClick={() => handleUpdateStatus(transaction.id, "failed")}
                                  disabled={transaction.status === "failed"}
                                >
                                  Mark Failed
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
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

export default AdminTransactions;