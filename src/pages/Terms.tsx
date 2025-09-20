import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText, Shield, AlertCircle, Scale } from "lucide-react";

const Terms = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing and using TrendGrid ('the Platform'), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service."
    },
    {
      title: "2. Use License",
      content: "Permission is granted to temporarily access the materials (information or software) on TrendGrid for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title."
    },
    {
      title: "3. Account Registration",
      content: "To access certain features of the Platform, you must register for an account. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate, current, and complete."
    },
    {
      title: "4. Earning and Rewards",
      content: "TrendGrid Tokens (TGT) are earned by completing AI training tasks. The amount of tokens earned depends on task difficulty, accuracy, and your subscription tier. Rewards are subject to our verification processes and anti-fraud measures."
    },
    {
      title: "5. Subscription Tiers",
      content: "TrendGrid offers different subscription tiers (Free, Basic, Silver, Gold, Platinum) with varying benefits. Subscription fees are non-refundable unless otherwise required by law. We reserve the right to modify subscription prices with 30 days' notice."
    },
    {
      title: "6. AI Training Tasks",
      content: "By participating in AI training tasks, you grant TrendGrid and its partners a non-exclusive, worldwide, royalty-free license to use your responses for improving AI models. You agree to provide honest and accurate responses to all tasks."
    },
    {
      title: "7. Payment and Withdrawals",
      content: "Minimum withdrawal amounts and processing times vary by payment method and region. TrendGrid reserves the right to verify your identity before processing withdrawals. Transaction fees may apply based on your chosen payment method."
    },
    {
      title: "8. Prohibited Activities",
      content: "Users are prohibited from: Using automated systems or bots to complete tasks, creating multiple accounts, sharing accounts with others, attempting to manipulate or cheat the system, or using the Platform for any illegal activities."
    },
    {
      title: "9. Intellectual Property",
      content: "All content on TrendGrid, including text, graphics, logos, and software, is the property of TrendGrid or its content suppliers and is protected by international copyright laws."
    },
    {
      title: "10. Privacy and Data Protection",
      content: "Your use of our Platform is also governed by our Privacy Policy. We are committed to protecting your personal information and comply with applicable data protection regulations including GDPR and CCPA."
    },
    {
      title: "11. Disclaimer of Warranties",
      content: "The Platform is provided 'as is' without any warranties, expressed or implied. TrendGrid does not warrant that the service will be uninterrupted, secure, or error-free."
    },
    {
      title: "12. Limitation of Liability",
      content: "TrendGrid shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use the Platform."
    },
    {
      title: "13. Termination",
      content: "We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms."
    },
    {
      title: "14. Governing Law",
      content: "These Terms shall be governed and construed in accordance with the laws of the United States, without regard to its conflict of law provisions."
    },
    {
      title: "15. Changes to Terms",
      content: "TrendGrid reserves the right to update these terms at any time. We will notify users of any material changes via email or Platform notification. Continued use of the Platform after changes constitutes acceptance of the new terms."
    },
    {
      title: "16. Contact Information",
      content: "For questions about these Terms of Service, please contact us at legal@trendgrid.com or through our Support page."
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Scale className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold">Terms of Service</h1>
          </div>
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <Card className="p-8">
          <div className="flex items-start gap-3 mb-6 p-4 bg-amber-500/10 rounded-lg border border-amber-500/20">
            <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold text-amber-700 dark:text-amber-400 mb-1">Important Notice</p>
              <p className="text-muted-foreground">
                Please read these terms carefully before using TrendGrid. By using our platform, you agree to be bound by these terms and conditions.
              </p>
            </div>
          </div>

          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-6">
              {sections.map((section, index) => (
                <div key={index}>
                  <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    {section.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {section.content}
                  </p>
                  {index < sections.length - 1 && <Separator className="mt-6" />}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="mt-8 p-4 bg-primary/5 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-5 w-5 text-primary" />
              <p className="font-semibold">Your Agreement</p>
            </div>
            <p className="text-sm text-muted-foreground">
              By continuing to use TrendGrid, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
            </p>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Terms;