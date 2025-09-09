import { Link } from "react-router-dom";
import { Mail, MessageCircle, Shield, Lock, HeadphonesIcon } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              TrendGrid
            </h3>
            <p className="text-muted-foreground text-sm">
              Earn easily with simple tasks. Fast payouts, secure wallet, and premium packages.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/premium" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Premium Packages
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/wallet" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Wallet
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="mailto:support@trendgrid.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                <Mail className="h-4 w-4" />
                support@trendgrid.com
              </a>
              <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm">
                <MessageCircle className="h-4 w-4" />
                Live Chat
              </button>
              <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm">
                <HeadphonesIcon className="h-4 w-4" />
                24/7 Support
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} TrendGrid. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="h-4 w-4 text-secondary" />
                SSL Secured
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Lock className="h-4 w-4 text-secondary" />
                Safe Payments
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;