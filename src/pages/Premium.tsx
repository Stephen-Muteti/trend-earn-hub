import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Crown, Zap, Star, Diamond } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";

const Premium = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const packages = [
    {
      name: "Basic",
      price: 10,
      icon: Zap,
      color: "text-blue-500",
      bgGradient: "from-blue-500/10 to-blue-600/10",
      features: [
        "5 daily tasks",
        "1X rewards",
        "Easy tasks",
        "1 payout per month",
        "Basic support"
      ],
      popular: false,
    },
    {
      name: "Silver",
      price: 20,
      icon: Star,
      color: "text-gray-400",
      bgGradient: "from-gray-400/10 to-gray-500/10",
      features: [
        "10 daily tasks",
        "1.2X rewards",
        "Easy and Medium tasks",
        "Weekly payouts",
        "Priority support"
      ],
      popular: false,
    },
    {
      name: "Gold",
      price: 35,
      icon: Crown,
      color: "text-yellow-500",
      bgGradient: "from-yellow-500/10 to-yellow-600/10",
      features: [
        "15 daily tasks",
        "1.5X rewards",
        "Easy, Medium and Hard tasks",
        "Daily payouts",
        "Exclusive support"
      ],
      popular: true,
    },
    {
      name: "Platinum",
      price: 50,
      icon: Diamond,
      color: "text-purple-500",
      bgGradient: "from-purple-500/10 to-purple-600/10",
      features: [
        "25 daily tasks",
        "2X rewards",
        "Easy, Medium and Hard tasks",
        "Instant payouts",
        "Dedicated support"
      ],
      popular: false,
    },
  ];

  const handleBuyPackage = (packageName: string, price: number) => {
    navigate('/checkout', {
      state: {
        packageName,
        packagePrice: price
      }
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Premium Packages
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Unlock your earning potential with our premium packages. Higher tasks, better rewards!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <Card 
                key={pkg.name} 
                className={`relative p-6 hover:shadow-1xl transition-all ${
                  pkg.popular ? 'border-primary shadow-glow' : ''
                }`}
              >
                {pkg.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-primary-foreground">
                    MOST POPULAR
                  </Badge>
                )}
                
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${pkg.bgGradient} mb-6`}>
                  <Icon className={`h-12 w-12 ${pkg.color} mx-auto`} />
                </div>

                <h3 className="text-2xl font-bold text-center mb-2">{pkg.name}</h3>
                <div className="text-center mb-6">
                  <span className="text-2xl font-semibold">${pkg.price.toLocaleString()}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>

                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={pkg.popular ? "premium" : "gradient"}
                  className="w-full rounded-xl"
                  size="lg"
                  onClick={() => handleBuyPackage(pkg.name, pkg.price)}
                >
                  Buy {pkg.name} Package
                </Button>
              </Card>
            );
          })}
        </div>

        <Card className="mt-12 p-8 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20 max-w-6xl mx-auto">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Why Go Premium?</h2>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">10x</div>
                <p className="text-muted-foreground">Higher earning potential</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary mb-2">24/7</div>
                <p className="text-muted-foreground">VIP support access</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent mb-2">Instant</div>
                <p className="text-muted-foreground">Fast withdrawal processing</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Premium;
