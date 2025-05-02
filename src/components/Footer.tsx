
import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="bg-shop-DEFAULT text-white py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Shop Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">FASHION FORWARD</h3>
            <p className="text-sm text-gray-300">
              Elevate your style with our curated collection of modern, sustainable fashion.
            </p>
          </div>

          {/* Shop Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Shop</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/products?category=new" className="hover:text-white transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/products?category=bestsellers" className="hover:text-white transition-colors">
                  Bestsellers
                </Link>
              </li>
              <li>
                <Link to="/products?category=sale" className="hover:text-white transition-colors">
                  Sale
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Help</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/shipping" className="hover:text-white transition-colors">
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-white transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Connect</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Email: hello@fashionforward.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li className="pt-2">
                <div className="flex space-x-4">
                  <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
                    IG
                  </a>
                  <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
                    FB
                  </a>
                  <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">
                    TW
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Fashion Forward. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
