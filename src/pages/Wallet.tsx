import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowUpRight, ArrowDownLeft, DollarSign, TrendingUp, 
  Clock, CheckCircle, XCircle, AlertCircle 
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";

const Wallet = () => {
  const { toast } = useToast();
  const [balance] = useState(25450.50);

  const transactions = [
    { id: 1, type: "deposit", amount: 5000, status: "completed", date: "2024-01-15", time: "14:30" },
    { id: 2, type: "withdrawal", amount: 2500, status: "completed", date: "2024-01-14", time: "09:15" },
    { id: 3, type: "earnings", amount: 1250, status: "completed", date: "2024-01-13", time: "18:45" },
    { id: 4, type: "deposit", amount: 10000, status: "pending", date: "2024-01-13", time: "11:20" },
    { id: 5, type: "withdrawal", amount: 3000, status: "failed", date: "2024-01-12", time: "16:00" },
  ];

  const handleDeposit = () => {
    toast({
      title: "Deposit Initiated",
      description: "Redirecting to payment gateway...",
    });
  };

  const handleWithdraw = () => {
    toast({
      title: "Withdrawal Request",
      description: "Please verify your bank details first.",
    });
  };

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
        return <Badge className="bg-secondary/10 text-secondary border-secondary/20">Completed</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">Pending</Badge>;
      case "failed":
        return <Badge variant="destructive">Failed</Badge>;
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Wallet</h1>

        {/* Balance Card */}
        <Card className="p-8 mb-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <p className="text-muted-foreground mb-2">Available Balance</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl md:text-5xl font-bold">KES {balance.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 mt-4 text-secondary">
                <TrendingUp className="h-5 w-5" />
                <span className="text-sm font-medium">+12.5% from last month</span>
              </div>
            </div>
            <div className="flex gap-4">
              <Button 
                size="lg" 
                variant="success" 
                onClick={handleDeposit}
                className="gap-2"
              >
                <ArrowDownLeft className="h-5 w-5" />
                Deposit
              </Button>
              <Button 
                size="lg" 
                variant="gradient" 
                onClick={handleWithdraw}
                className="gap-2"
              >
                <ArrowUpRight className="h-5 w-5" />
                Withdraw
              </Button>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Deposits</p>
                <p className="text-2xl font-bold">KES 45,000</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <ArrowDownLeft className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Withdrawals</p>
                <p className="text-2xl font-bold">KES 19,550</p>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                <ArrowUpRight className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Earnings</p>
                <p className="text-2xl font-bold">KES 8,750</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-accent" />
              </div>
            </div>
          </Card>
        </div>

        {/* Transaction History */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">Transaction History</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2">Type</th>
                  <th className="text-left py-3 px-2">Amount</th>
                  <th className="text-left py-3 px-2">Date</th>
                  <th className="text-left py-3 px-2">Time</th>
                  <th className="text-left py-3 px-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b hover:bg-muted/50 transition-colors">
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-2">
                        {transaction.type === "deposit" && (
                          <ArrowDownLeft className="h-4 w-4 text-primary" />
                        )}
                        {transaction.type === "withdrawal" && (
                          <ArrowUpRight className="h-4 w-4 text-secondary" />
                        )}
                        {transaction.type === "earnings" && (
                          <DollarSign className="h-4 w-4 text-accent" />
                        )}
                        <span className="capitalize font-medium">{transaction.type}</span>
                      </div>
                    </td>
                    <td className="py-4 px-2">
                      <span className={`font-semibold ${
                        transaction.type === "withdrawal" ? "text-destructive" : "text-secondary"
                      }`}>
                        {transaction.type === "withdrawal" ? "-" : "+"}
                        KES {transaction.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 px-2 text-muted-foreground">{transaction.date}</td>
                    <td className="py-4 px-2 text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {transaction.time}
                      </div>
                    </td>
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(transaction.status)}
                        {getStatusBadge(transaction.status)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Wallet;