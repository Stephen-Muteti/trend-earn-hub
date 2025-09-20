import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  HeadphonesIcon, 
  MessageCircle, 
  Mail, 
  Clock, 
  HelpCircle,
  Book,
  Zap,
  CreditCard,
  Shield,
  Users,
  AlertCircle,
  CheckCircle,
  Send
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Support = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const faqs = [
    {
      category: "Getting Started",
      icon: <Book className="h-5 w-5" />,
      questions: [
        {
          q: "How do I start earning on TrendGrid?",
          a: "Simply register for a free account, complete your profile, and start with easy AI training tasks. You'll earn TGT tokens for each completed task."
        },
        {
          q: "What are AI training tasks?",
          a: "AI training tasks are simple activities like answering trivia questions that help train AI models. The data you provide helps improve AI accuracy for our enterprise partners."
        },
        {
          q: "Is TrendGrid legitimate?",
          a: "Yes! TrendGrid partners with Fortune 500 companies to improve their AI models. We've paid out over $1 million in rewards to our users."
        }
      ]
    },
    {
      category: "Earnings & Rewards",
      icon: <CreditCard className="h-5 w-5" />,
      questions: [
        {
          q: "How much can I earn per task?",
          a: "Earnings vary by difficulty: Easy tasks (0.05 TGT), Medium tasks (0.15 TGT), Hard tasks (0.30 TGT). Premium members get multiplier bonuses."
        },
        {
          q: "What is the minimum withdrawal amount?",
          a: "The minimum withdrawal is 10 TGT for most payment methods. Some methods may have different minimums."
        },
        {
          q: "How long do withdrawals take?",
          a: "Withdrawals are typically processed within 24-48 hours. M-Pesa transfers are usually instant, while bank transfers may take 2-3 business days."
        },
        {
          q: "Which payment methods are supported?",
          a: "We support M-Pesa (Kenya), PayPal, Bank Transfer, and various mobile money services depending on your country."
        }
      ]
    },
    {
      category: "Subscription Tiers",
      icon: <Zap className="h-5 w-5" />,
      questions: [
        {
          q: "What are the benefits of premium subscriptions?",
          a: "Premium subscriptions unlock higher difficulty tasks, earning multipliers (up to 2x), unlimited daily tasks, and priority support."
        },
        {
          q: "Can I change my subscription tier?",
          a: "Yes, you can upgrade or downgrade your subscription at any time. Changes take effect immediately for upgrades and at the end of the billing period for downgrades."
        },
        {
          q: "Are there free tasks available?",
          a: "Yes! Free users get 3 tasks per day. You can complete these to earn tokens without any subscription."
        }
      ]
    },
    {
      category: "Technical Issues",
      icon: <AlertCircle className="h-5 w-5" />,
      questions: [
        {
          q: "I can't log into my account",
          a: "Try resetting your password using the 'Forgot Password' link. If issues persist, contact support with your registered email."
        },
        {
          q: "My task rewards weren't credited",
          a: "Rewards are usually credited instantly. If not received within 1 hour, contact support with your session ID."
        },
        {
          q: "The platform is running slowly",
          a: "Try clearing your browser cache, using a different browser, or checking your internet connection. We recommend Chrome or Firefox for best performance."
        }
      ]
    },
    {
      category: "Account & Security",
      icon: <Shield className="h-5 w-5" />,
      questions: [
        {
          q: "How do I secure my account?",
          a: "Use a strong, unique password and enable two-factor authentication (coming soon). Never share your login credentials."
        },
        {
          q: "Can I have multiple accounts?",
          a: "No, multiple accounts are against our Terms of Service and may result in account termination and forfeiture of earnings."
        },
        {
          q: "How do I delete my account?",
          a: "You can request account deletion through support. Note that this action is irreversible and you'll lose access to any remaining tokens."
        }
      ]
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <HeadphonesIcon className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">How Can We Help?</h1>
          <p className="text-muted-foreground text-lg">
            Get answers to your questions or reach out to our support team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-green-500/10 rounded-xl">
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </div>
            <h3 className="font-semibold mb-2">Average Response Time</h3>
            <p className="text-2xl font-bold text-primary">< 24 hours</p>
            <p className="text-sm text-muted-foreground mt-1">Monday to Friday</p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <Users className="h-8 w-8 text-blue-500" />
              </div>
            </div>
            <h3 className="font-semibold mb-2">Support Team</h3>
            <p className="text-2xl font-bold text-primary">24/7</p>
            <p className="text-sm text-muted-foreground mt-1">Always here to help</p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-purple-500/10 rounded-xl">
                <MessageCircle className="h-8 w-8 text-purple-500" />
              </div>
            </div>
            <h3 className="font-semibold mb-2">Live Chat</h3>
            <p className="text-2xl font-bold text-primary">Online</p>
            <p className="text-sm text-muted-foreground mt-1">Quick assistance</p>
          </Card>
        </div>

        <Tabs defaultValue="faq" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="faq">Frequently Asked Questions</TabsTrigger>
            <TabsTrigger value="contact">Contact Support</TabsTrigger>
          </TabsList>

          <TabsContent value="faq" className="space-y-6">
            {faqs.map((category, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {category.icon}
                  </div>
                  <h2 className="text-xl font-semibold">{category.category}</h2>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item, qIndex) => (
                    <AccordionItem key={qIndex} value={`item-${index}-${qIndex}`}>
                      <AccordionTrigger className="text-left">
                        <span className="flex items-center gap-2">
                          <HelpCircle className="h-4 w-4 text-primary" />
                          {item.q}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pl-6">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="contact">
            <Card className="p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">Send us a message</h2>
                <p className="text-muted-foreground">
                  Can't find what you're looking for? Our support team is here to help.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your issue or question in detail..."
                    rows={6}
                    required
                  />
                </div>

                <Button type="submit" variant="gradient" size="lg" className="w-full md:w-auto">
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-4 bg-primary/5 border-primary/20">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-semibold text-sm">Email Support</p>
                      <p className="text-xs text-muted-foreground">support@trendgrid.com</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 bg-secondary/5 border-secondary/20">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-secondary" />
                    <div>
                      <p className="font-semibold text-sm">Live Chat</p>
                      <p className="text-xs text-muted-foreground">Available 24/7</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 bg-accent/5 border-accent/20">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-accent" />
                    <div>
                      <p className="font-semibold text-sm">Response Time</p>
                      <p className="text-xs text-muted-foreground">Within 24 hours</p>
                    </div>
                  </div>
                </Card>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Support;