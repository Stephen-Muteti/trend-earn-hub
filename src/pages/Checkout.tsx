import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Lock, 
  Shield, 
  CheckCircle, 
  ArrowLeft,
  CreditCard,
  Smartphone,
  Globe,
  Loader2,
  AlertCircle
} from "lucide-react";
import Layout from "@/components/Layout";
import { userAPI, type CurrencyConversion } from "@/lib/userApi";
import { useToast } from "@/hooks/use-toast";

interface LocationState {
  packageName: string;
  packagePrice: number;
}

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currencyData, setCurrencyData] = useState<CurrencyConversion | null>(null);
  
  const state = location.state as LocationState;
  
  useEffect(() => {
    if (!state?.packageName || !state?.packagePrice) {
      navigate('/premium');
      return;
    }
    
    fetchCurrencyConversion();
  }, [state]);
  
  const fetchCurrencyConversion = async () => {
    if (!state) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await userAPI.getCurrencyConversion(
        state.packagePrice,
        state.packageName
      );
      setCurrencyData(data);
    } catch (err) {
      setError('Failed to load payment details. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  const getPaymentIcon = (method: string) => {
    switch (method?.toLowerCase()) {
      case 'm-pesa':
      case 'mpesa':
        return <Smartphone className="h-5 w-5" />;
      case 'stripe':
      case 'card':
        return <CreditCard className="h-5 w-5" />;
      default:
        return <Globe className="h-5 w-5" />;
    }
  };
  
  const getCountryFlag = (country: string) => {
    const flags: Record<string, string> = {
      'Kenya': '🇰🇪',
      'Nigeria': '🇳🇬',
      'South Africa': '🇿🇦',
      'Ghana': '🇬🇭',
      'United States': '🇺🇸',
      'United Kingdom': '🇬🇧',
    };
    return flags[country] || '🌍';
  };
  
  const handleProceedToPayment = () => {
    toast({
      title: "Proceeding to Payment",
      description: `Initiating secure ${currencyData?.payment_method} payment...`,
    });
    // Here you would integrate with actual payment gateway
  };
  
  if (!state) {
    return null;
  }
  
  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-lg">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => navigate('/premium')}
            className="mb-6 hover:bg-background/50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Packages
          </Button>
          
          <Card className="p-8 shadow-2xl border-border/50 bg-card/95 backdrop-blur">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
                <p className="text-muted-foreground">Loading payment details...</p>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-12">
                <AlertCircle className="h-12 w-12 text-destructive mb-4" />
                <p className="text-destructive mb-4">{error}</p>
                <Button onClick={fetchCurrencyConversion} variant="outline">
                  Try Again
                </Button>
              </div>
            ) : currencyData ? (
              <>
                {/* Header */}
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold mb-2">Secure Checkout</h1>
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <Lock className="h-4 w-4" />
                    <span className="text-sm">SSL Encrypted Payment</span>
                  </div>
                </div>
                
                {/* Package Details */}
                <div className="bg-background/50 rounded-lg p-6 mb-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-xl font-semibold">{state.packageName} Package</h2>
                      <p className="text-sm text-muted-foreground">Monthly Subscription</p>
                    </div>
                    <Badge variant="secondary" className="bg-gradient-primary text-primary-foreground">
                      Premium
                    </Badge>
                  </div>
                  
                  <Separator className="my-4" />
                  
                  {/* Location & Payment Method */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Location</span>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getCountryFlag(currencyData.country)}</span>
                        <span className="font-medium">{currencyData.country}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Payment Method</span>
                      <div className="flex items-center gap-2 text-primary">
                        {getPaymentIcon(currencyData.payment_method)}
                        <span className="font-medium">{currencyData.payment_method}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Price Breakdown */}
                <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg p-6 mb-6">
                  <h3 className="font-semibold mb-4">Order Summary</h3>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Package Price</span>
                      <span>${currencyData.original_amount.toFixed(2)} USD</span>
                    </div>
                    
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Exchange Rate</span>
                      <span>1 USD = {currencyData.exchange_rate} {currencyData.converted_currency}</span>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold">Total Amount</span>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">
                          {currencyData.converted_currency} {currencyData.converted_amount.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          (${currencyData.original_amount.toFixed(2)} USD)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Security Badges */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <Shield className="h-8 w-8 text-secondary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">100% Secure</p>
                  </div>
                  <div className="text-center">
                    <Lock className="h-8 w-8 text-secondary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">SSL Protected</p>
                  </div>
                  <div className="text-center">
                    <CheckCircle className="h-8 w-8 text-secondary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Verified Merchant</p>
                  </div>
                </div>
                
                {/* Security Notice */}
                <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4 mb-6">
                  <div className="flex items-start gap-3">
                    <Lock className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <div className="text-sm space-y-1">
                      <p className="font-medium">Your payment is secure</p>
                      <p className="text-muted-foreground">
                        We never store your card details or {currencyData.payment_method} PIN. 
                        All payments are encrypted over HTTPS.
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <Button
                  onClick={handleProceedToPayment}
                  size="lg"
                  className="w-full bg-gradient-primary hover:opacity-90 text-primary-foreground animate-pulse-slow"
                >
                  Proceed to {currencyData.payment_method} Payment
                </Button>
                
                {/* Footer Links */}
                <div className="mt-6 pt-6 border-t border-border/50">
                  <p className="text-xs text-center text-muted-foreground mb-3">
                    Powered securely by Tuma API
                  </p>
                  <div className="flex justify-center gap-6 text-xs">
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      Refund Policy
                    </button>
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      Privacy Policy
                    </button>
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      24/7 Support
                    </button>
                  </div>
                </div>
              </>
            ) : null}
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;