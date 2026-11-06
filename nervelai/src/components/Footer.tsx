'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Twitter, Youtube, Linkedin } from 'lucide-react';

const footerLinks = {
  Platform: [
    { label: 'Projects', href: '/projects' },
    { label: 'Simulator', href: '/simulator' },
    { label: 'AI Generator', href: '/ai-generator' },
    { label: 'Component Sourcing', href: '/projects' },
  ],
  Resources: [
    { label: 'Getting Started', href: '#' },
    { label: 'Documentation', href: '#' },
    { label: 'Arduino Guide', href: '#' },
    { label: 'Video Tutorials', href: '#' },
  ],
  Community: [
    { label: 'Discord', href: '#' },
    { label: 'GitHub', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Contribute', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Licenses', href: '#' },
  ],
};

const socialLinks = [
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-16 pb-12 border-b border-gray-200">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Stay in the loop
            </h3>
            <p className="text-sm text-gray-500">
              Get notified about new projects, features, and IoT tutorials delivered
              to your inbox.
            </p>
          </div>
          <div className="flex w-full lg:w-auto gap-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="input-field max-w-xs text-sm !py-2.5"
            />
            <button className="btn-primary text-sm !px-5 !py-2.5 flex items-center gap-2 whitespace-nowrap">
              Subscribe
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold">
              <span className="text-gray-900">nervel</span>
              <span className="text-nervel-600">ai</span>
            </span>
            <span className="text-sm text-gray-400">
              © {new Date().getFullYear()} Nervelai. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all duration-200"
                aria-label={social.label}
              >
                <social.icon className="w-4.5 h-4.5" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
