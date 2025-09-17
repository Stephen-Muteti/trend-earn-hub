import { Card } from "@/components/ui/card";
import { Users, Target, Award, Globe } from "lucide-react";
import Layout from "@/components/Layout";

const About = () => {
  const stats = [
    { icon: Users, label: "Active Users", value: "10,000+" },
    { icon: Globe, label: "Countries", value: "25+" },
    { icon: Award, label: "Tasks Completed", value: "1M+" },
    { icon: Target, label: "Success Rate", value: "99.9%" },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-8 text-center">About TrendGrid</h1>
          
          <Card className="p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-muted-foreground mb-4">
              We're building better AI through human input. Our community earns TrendGrid Tokens for completing micro-tasks that help train our models. We believe that everyone should have access to simple, legitimate opportunities to earn rewards while contributing to AI development.
            </p>
            <p className="text-muted-foreground">
              Founded in 2023, we've quickly grown to become one of the most trusted platforms in the online earning space, with thousands of satisfied users worldwide.
            </p>
          </Card>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="p-6 text-center">
                  <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </Card>
              );
            })}
          </div>

          <Card className="p-8">
            <h2 className="text-2xl font-semibold mb-4">Why Choose Us?</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li>• Legitimate earning opportunities verified by our team</li>
              <li>• Fast and secure payment processing</li>
              <li>• 24/7 customer support</li>
              <li>• Transparent pricing with no hidden fees</li>
              <li>• Regular updates and new earning opportunities</li>
              <li>• Community-driven platform with user feedback integration</li>
            </ul>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default About;
