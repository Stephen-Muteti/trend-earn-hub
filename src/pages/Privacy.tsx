import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Shield, Lock, Eye, Database, Globe, UserCheck, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Privacy = () => {
  const sections = [
    {
      icon: <Database className="h-5 w-5" />,
      title: "Information We Collect",
      subsections: [
        {
          subtitle: "Personal Information",
          content: "When you register for TrendGrid, we collect your full name, email address, phone number, country of residence, and password (encrypted). This information is essential for account creation and security."
        },
        {
          subtitle: "Task Performance Data",
          content: "We collect data about your interactions with AI training tasks, including responses, completion times, accuracy rates, and patterns. This helps us improve our AI models and ensure quality."
        },
        {
          subtitle: "Payment Information",
          content: "For withdrawals and premium subscriptions, we collect necessary payment details. We do not store credit card numbers or banking credentials directly - these are processed through secure third-party payment providers."
        },
        {
          subtitle: "Device and Usage Information",
          content: "We automatically collect information about your device, browser type, IP address, and how you interact with our platform to improve user experience and security."
        }
      ]
    },
    {
      icon: <Eye className="h-5 w-5" />,
      title: "How We Use Your Information",
      subsections: [
        {
          subtitle: "Service Provision",
          content: "To create and manage your account, process tasks and rewards, handle payments and withdrawals, and provide customer support."
        },
        {
          subtitle: "AI Model Training",
          content: "Your task responses are used to train and improve AI models for our enterprise partners. All data is anonymized and aggregated before sharing."
        },
        {
          subtitle: "Communication",
          content: "To send important account updates, security alerts, promotional offers (with your consent), and respond to your inquiries."
        },
        {
          subtitle: "Platform Improvement",
          content: "To analyze usage patterns, detect and prevent fraud, enhance security measures, and develop new features."
        }
      ]
    },
    {
      icon: <UserCheck className="h-5 w-5" />,
      title: "Information Sharing",
      subsections: [
        {
          subtitle: "Enterprise Partners",
          content: "Anonymized and aggregated task response data is shared with our AI development partners. No personal identifying information is ever shared."
        },
        {
          subtitle: "Service Providers",
          content: "We work with trusted third-party services for payment processing, email delivery, and infrastructure. These providers have limited access to your information as needed to perform their services."
        },
        {
          subtitle: "Legal Requirements",
          content: "We may disclose information when required by law, court order, or to protect the rights and safety of TrendGrid, our users, or others."
        },
        {
          subtitle: "Business Transfers",
          content: "In the event of a merger, acquisition, or sale of assets, user information may be transferred. We will notify you of any such change."
        }
      ]
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: "Data Security",
      subsections: [
        {
          subtitle: "Encryption",
          content: "All data transmissions are encrypted using industry-standard SSL/TLS protocols. Passwords are hashed using bcrypt with salt."
        },
        {
          subtitle: "Access Controls",
          content: "We implement strict access controls, limiting data access to authorized personnel only on a need-to-know basis."
        },
        {
          subtitle: "Regular Audits",
          content: "We conduct regular security audits and vulnerability assessments to identify and address potential risks."
        },
        {
          subtitle: "Incident Response",
          content: "We have procedures in place to detect, investigate, and respond to data breaches. Users will be notified promptly if their data is affected."
        }
      ]
    },
    {
      icon: <Globe className="h-5 w-5" />,
      title: "Your Rights and Choices",
      subsections: [
        {
          subtitle: "Access and Correction",
          content: "You can access and update your personal information through your account settings or by contacting support."
        },
        {
          subtitle: "Data Portability",
          content: "You have the right to request a copy of your personal data in a structured, machine-readable format."
        },
        {
          subtitle: "Deletion",
          content: "You can request account deletion at any time. Some information may be retained for legal or legitimate business purposes."
        },
        {
          subtitle: "Marketing Communications",
          content: "You can opt-out of promotional emails at any time using the unsubscribe link in our emails or through account settings."
        },
        {
          subtitle: "Cookie Preferences",
          content: "You can manage cookie preferences through your browser settings. Note that disabling cookies may affect platform functionality."
        }
      ]
    },
    {
      icon: <Lock className="h-5 w-5" />,
      title: "Data Retention",
      content: "We retain personal information for as long as necessary to provide services and comply with legal obligations. Task performance data is typically retained for 3 years. Account information is retained for 1 year after account closure for legal and security purposes."
    },
    {
      icon: <Mail className="h-5 w-5" />,
      title: "Contact Us",
      content: "If you have questions about this Privacy Policy or our data practices, please contact our Data Protection Officer at privacy@trendgrid.com or through our Support page. We aim to respond to all privacy inquiries within 30 days."
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold">Privacy Policy</h1>
          </div>
          <p className="text-muted-foreground mb-4">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <div className="flex gap-2 flex-wrap">
            <Badge variant="secondary">GDPR Compliant</Badge>
            <Badge variant="secondary">CCPA Compliant</Badge>
            <Badge variant="secondary">ISO 27001</Badge>
            <Badge variant="secondary">SSL Secured</Badge>
          </div>
        </div>

        <Card className="p-8">
          <div className="mb-6">
            <p className="text-muted-foreground leading-relaxed">
              At TrendGrid, we take your privacy seriously. This Privacy Policy explains how we collect, use, share, and protect your personal information when you use our AI training platform. We are committed to transparency and giving you control over your data.
            </p>
          </div>

          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-8">
              {sections.map((section, index) => (
                <div key={index}>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    {section.icon}
                    {section.title}
                  </h2>
                  
                  {section.subsections ? (
                    <div className="space-y-4 ml-7">
                      {section.subsections.map((subsection, subIndex) => (
                        <div key={subIndex}>
                          <h3 className="font-medium text-lg mb-2">{subsection.subtitle}</h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {subsection.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground leading-relaxed ml-7">
                      {section.content}
                    </p>
                  )}
                  
                  {index < sections.length - 1 && <Separator className="mt-8" />}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4 bg-primary/5 border-primary/20">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="h-5 w-5 text-primary" />
                <p className="font-semibold">Your Privacy Matters</p>
              </div>
              <p className="text-sm text-muted-foreground">
                We never sell your personal information to third parties.
              </p>
            </Card>
            
            <Card className="p-4 bg-secondary/5 border-secondary/20">
              <div className="flex items-center gap-2 mb-2">
                <Lock className="h-5 w-5 text-secondary" />
                <p className="font-semibold">Data Encryption</p>
              </div>
              <p className="text-sm text-muted-foreground">
                All data is encrypted in transit and at rest using industry standards.
              </p>
            </Card>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Privacy;