// src/components/layout/Footer/Footer.tsx
import React from 'react';
import { Heart, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold">HealthBook</span>
            </div>
            <p className="text-secondary-300 text-sm">
              Connecting patients with healthcare professionals seamlessly. 
              Book appointments with confidence and convenience.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-secondary-300 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-secondary-300 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-secondary-300 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-secondary-300 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Find Doctors
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Book Appointment
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  My Bookings
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Health Articles
                </a>
              </li>
            </ul>
          </div>

          {/* Specializations */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Specializations</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Cardiology
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Dermatology
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Neurology
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Pediatrics
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-2 text-secondary-300 text-sm">
              <li>123 Healthcare St.</li>
              <li>Medical District, City 12345</li>
              <li>contact@healthbook.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-800 mt-8 pt-8 text-center text-secondary-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()} HealthBook. All rights reserved. 
            Made with ❤️ for better healthcare.
          </p>
          <div className="mt-2 space-x-4">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;