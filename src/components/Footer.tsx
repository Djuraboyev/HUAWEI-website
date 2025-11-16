import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/products/smartphones" className="hover:text-primary transition-colors">Smartphones</Link></li>
              <li><Link to="/products/laptops" className="hover:text-primary transition-colors">Laptops</Link></li>
              <li><Link to="/products/tablets" className="hover:text-primary transition-colors">Tablets</Link></li>
              <li><Link to="/products/wearables" className="hover:text-primary transition-colors">Wearables</Link></li>
              <li><Link to="/products/audio" className="hover:text-primary transition-colors">Audio</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/support/warranty" className="hover:text-primary transition-colors">Warranty</Link></li>
              <li><Link to="/support/downloads" className="hover:text-primary transition-colors">Downloads</Link></li>
              <li><Link to="/support/service-center" className="hover:text-primary transition-colors">Service Centers</Link></li>
              <li><Link to="/support/faq" className="hover:text-primary transition-colors">FAQs</Link></li>
              <li><Link to="/support/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Huawei</Link></li>
              <li><Link to="/about/sustainability" className="hover:text-primary transition-colors">Sustainability</Link></li>
              <li><Link to="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link to="/press" className="hover:text-primary transition-colors">Press</Link></li>
              <li><Link to="/investors" className="hover:text-primary transition-colors">Investors</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/legal/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/legal/terms" className="hover:text-primary transition-colors">Terms of Use</Link></li>
              <li><Link to="/legal/cookies" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
              <li><Link to="/legal/warranty" className="hover:text-primary transition-colors">Warranty Terms</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="https://facebook.com/huawei" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://twitter.com/huawei" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://instagram.com/huawei" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://youtube.com/huawei" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com/company/huawei" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-6">
              <select className="text-sm border border-border rounded-md px-3 py-1 bg-background">
                <option>Global / English</option>
                <option>中国 / 中文</option>
                <option>Deutschland / Deutsch</option>
                <option>France / Français</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2024 Huawei Technologies Co., Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
