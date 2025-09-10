import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, TrendingUp, Users, ArrowUpRight, 
  ArrowDownLeft, Plus, Eye, BarChart3, PieChart 
} from "lucide-react";
import { Link } from "react-router-dom";
import AdminLayout from "@/components/admin/AdminLayout";

const AdminDashboard = () => {
  const stats = [
    {
      title: "Total Amount Available",
      value: "KES 2,450,000",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "primary"
    },
    {
      title: "Total Deposits",
      value: "KES 1,850,000",
      change: "+8.2%", 
      trend: "up",
      icon: ArrowDownLeft,
      color: "secondary"
    },
    {
      title: "Total Withdrawals",
      value: "KES 950,000",
      change: "-2.1%",
      trend: "down", 
      icon: ArrowUpRight,
      color: "accent"
    },
    {
      title: "Active Marketers",
      value: "1,248",
      change: "+15.3%",
      trend: "up",
      icon: Users,
      color: "secondary"
    }
  ];

  const recentTransactions = [
    { id: "TXN001", user: "John Doe", type: "Deposit", amount: "5,000", status: "completed", date: "2024-01-15" },
    { id: "TXN002", user: "Jane Smith", type: "Withdrawal", amount: "2,500", status: "pending", date: "2024-01-15" },
    { id: "TXN003", user: "Mike Johnson", type: "Deposit", amount: "10,000", status: "completed", date: "2024-01-14" },
    { id: "TXN004", user: "Sarah Wilson", type: "Withdrawal", amount: "1,200", status: "failed", date: "2024-01-14" },
    { id: "TXN005", user: "David Brown", type: "Deposit", amount: "7,500", status: "completed", date: "2024-01-14" },
  ];

  const topMarketers = [
    { name: "Alice Cooper", earnings: "KES 45,000", referrals: 28, status: "active" },
    { name: "Bob Miller", earnings: "KES 38,500", referrals: 22, status: "active" },
    { name: "Charlie Davis", earnings: "KES 32,100", referrals: 19, status: "active" },
    { name: "Diana Ross", earnings: "KES 28,900", referrals: 16, status: "active" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-secondary/10 text-secondary border-secondary/20";
      case "pending": return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      case "failed": return "bg-destructive/10 text-destructive border-destructive/20";
      default: return "";
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Dashboard Overview</h1>
            <p className="text-muted-foreground">Welcome back, manage your TrendGrid platform</p>
          </div>
          <div className="flex gap-2">
            <Link to="/admin/marketers">
              <Button variant="outline" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Marketer
              </Button>
            </Link>
            <Link to="/admin/transactions">
              <Button variant="gradient" className="gap-2">
                <Eye className="h-4 w-4" />
                View Transactions
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <div className="flex items-center gap-1">
                      <TrendingUp className={`h-4 w-4 ${
                        stat.trend === "up" ? "text-secondary" : "text-destructive"
                      }`} />
                      <span className={`text-sm font-medium ${
                        stat.trend === "up" ? "text-secondary" : "text-destructive"
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    stat.color === "primary" ? "bg-primary/10" :
                    stat.color === "secondary" ? "bg-secondary/10" :
                    stat.color === "accent" ? "bg-accent/10" : "bg-muted"
                  }`}>
                    <Icon className={`h-6 w-6 ${
                      stat.color === "primary" ? "text-primary" :
                      stat.color === "secondary" ? "text-secondary" :
                      stat.color === "accent" ? "text-accent" : "text-muted-foreground"
                    }`} />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Deposits vs Withdrawals</h3>
              <BarChart3 className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="h-64 bg-muted/20 rounded-xl flex items-center justify-center">
              <p className="text-muted-foreground">Chart Component Placeholder</p>
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">User Activity Breakdown</h3>
              <PieChart className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="h-64 bg-muted/20 rounded-xl flex items-center justify-center">
              <p className="text-muted-foreground">Pie Chart Component Placeholder</p>
            </div>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Transactions */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Transactions</h3>
              <Link to="/admin/transactions">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      transaction.type === "Deposit" ? "bg-primary/10" : "bg-secondary/10"
                    }`}>
                      {transaction.type === "Deposit" ? 
                        <ArrowDownLeft className={`h-4 w-4 ${transaction.type === "Deposit" ? "text-primary" : "text-secondary"}`} /> :
                        <ArrowUpRight className={`h-4 w-4 ${transaction.type === "Deposit" ? "text-primary" : "text-secondary"}`} />
                      }
                    </div>
                    <div>
                      <p className="font-medium text-sm">{transaction.user}</p>
                      <p className="text-xs text-muted-foreground">{transaction.type} • {transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">KES {transaction.amount}</p>
                    <Badge className={`text-xs ${getStatusColor(transaction.status)}`}>
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Top Marketers */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Top Marketers This Month</h3>
              <Link to="/admin/marketers">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {topMarketers.map((marketer, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                      #{index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{marketer.name}</p>
                      <p className="text-xs text-muted-foreground">{marketer.referrals} referrals</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">{marketer.earnings}</p>
                    <Badge className="text-xs bg-secondary/10 text-secondary border-secondary/20">
                      {marketer.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;