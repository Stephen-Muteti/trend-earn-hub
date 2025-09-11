import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  ArrowRight, Shield, Clock, Brain, Coins, Users, 
  CheckCircle, TrendingUp, Zap, Award, Star, ChevronRight, Trophy
} from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";

const Landing = () => {
  const { toast } = useToast();

  const handleDepositClick = () => {
    toast({
      title: "Deposit Feature",
      description: "Please login or register to access your wallet.",
    });
  };

  const features = [
    { icon: Coins, title: "Instant Token Rewards", description: "Earn TrendGrid Tokens immediately after completing tasks" },
    { icon: Brain, title: "Help Improve AI", description: "Your input directly contributes to training advanced AI models" },
    { icon: Trophy, title: "Simple Tasks", description: "Trivia & Click Progression games anyone can play" },
    { icon: Shield, title: "Secure Platform", description: "Enterprise-grade security for your data and rewards" },
  ];

  const testimonials = [
    { name: "Sarah K.", rating: 5, text: "I've earned over KES 50,000 in just 2 months!" },
    { name: "John M.", rating: 5, text: "Fast payouts and reliable platform. Highly recommended!" },
    { name: "Alice W.", rating: 5, text: "The premium packages are worth every penny!" },
  ];

  const topEarners = [
    { name: "David L.", earnings: "KES 15,430", badge: "Gold" },
    { name: "Mary N.", earnings: "KES 12,890", badge: "Silver" },
    { name: "Peter K.", earnings: "KES 10,250", badge: "Bronze" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section 
        className="relative min-h-[600px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background/90" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-rainbow bg-clip-text text-transparent">
              Train the Future of AI with TrendGrid
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Complete simple Train AI tasks and earn TrendGrid Tokens
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/tasks">
                <Button 
                  size="xl" 
                  variant="gradient"
                  className="gap-3"
                >
                  <Brain className="h-6 w-6" />
                  Start Training AI
                </Button>
              </Link>
              <Link to="/rewards">
                <Button 
                  size="xl" 
                  variant="success"
                  className="gap-3"
                >
                  <Trophy className="h-6 w-6" />
                  View Rewards
                </Button>
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">10,000+</div>
                <div className="text-sm text-muted-foreground">AI Trainers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">1M+</div>
                <div className="text-sm text-muted-foreground">Tasks Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">99.9%</div>
                <div className="text-sm text-muted-foreground">Accuracy Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-radial">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            How to Start Earning Tokens
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="p-6 text-center hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Sign Up</h3>
              <p className="text-muted-foreground">Create your free account in seconds</p>
            </Card>
            <Card className="p-6 text-center hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Train AI</h3>
              <p className="text-muted-foreground">Complete trivia & click progression tasks</p>
            </Card>
            <Card className="p-6 text-center hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Coins className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Earn Tokens</h3>
              <p className="text-muted-foreground">Get instant TGT rewards for every task</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose TrendGrid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose TrendGrid?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 hover:shadow-xl transition-all group">
                  <Icon className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top Earners */}
      <section className="py-20 bg-gradient-radial">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Top Earners Today
          </h2>
          <div className="max-w-4xl mx-auto">
            {topEarners.map((earner, index) => (
              <Card key={index} className="p-4 mb-4 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                      #{index + 1}
                    </div>
                    <div>
                      <div className="font-semibold">{earner.name}</div>
                      <div className="text-sm text-muted-foreground">{earner.badge} Member</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-secondary">{earner.earnings}</div>
                </div>
              </Card>
            ))}
            <div className="text-center mt-8">
              <Link to="/premium">
                <Button variant="premium" size="lg" className="gap-2">
                  <Award className="h-5 w-5" />
                  Join Premium to Earn More
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            What Our Users Say
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current text-yellow-500" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                <div className="font-semibold">{testimonial.name}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-secondary" />
              <div>
                <div className="font-semibold">SSL Secured</div>
                <div className="text-xs text-muted-foreground">256-bit encryption</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-8 w-8 text-secondary" />
              <div>
                <div className="font-semibold">Verified Platform</div>
                <div className="text-xs text-muted-foreground">Licensed & Regulated</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-8 w-8 text-secondary" />
              <div>
                <div className="font-semibold">Growing Community</div>
                <div className="text-xs text-muted-foreground">10,000+ active users</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Landing;