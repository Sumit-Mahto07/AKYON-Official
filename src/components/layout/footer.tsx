"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Globe, ExternalLink, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  services: [
    { label: "AI & Machine Learning", href: "/services#ai-ml" },
    { label: "Web Development", href: "/services#web-development" },
    { label: "Mobile Development", href: "/services#mobile" },
    { label: "Cloud Solutions", href: "/services#cloud" },
    { label: "Data Analytics", href: "/services#analytics" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Careers", href: "/about#careers" },
    { label: "Blog", href: "/resources" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/privacy#cookies" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="text-3xl font-black tracking-tight bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                AKYON
              </span>
            </Link>
            <p className="mt-4 text-background/70 max-w-sm leading-relaxed">
              Transforming businesses with cutting-edge AI, cloud, and software solutions. Building the future, one innovation at a time.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center space-x-3 text-background/70">
                <Mail className="h-4 w-4" />
                <span className="text-sm">hello@akyon.tech</span>
              </div>
              <div className="flex items-center space-x-3 text-background/70">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-background/70">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">San Francisco, CA & Bangalore, India</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-4">Newsletter</h3>
            <p className="text-sm text-background/70 mb-4">Stay updated with our latest insights and innovations.</p>
            <div className="flex space-x-2">
              <Input placeholder="Your email" className="bg-background/10 border-background/20 text-background placeholder:text-background/50" />
              <Button size="sm" variant="secondary">Subscribe</Button>
            </div>
            <div className="mt-6">
              <h4 className="font-semibold text-sm mb-3">Follow Us</h4>
              <div className="flex space-x-3">
                <a href="#" className="p-2 rounded-lg bg-background/10 hover:bg-background/20 transition-colors" aria-label="LinkedIn">
                  <Globe className="h-4 w-4" />
                </a>
                <a href="#" className="p-2 rounded-lg bg-background/10 hover:bg-background/20 transition-colors" aria-label="Twitter">
                  <Share2 className="h-4 w-4" />
                </a>
                <a href="#" className="p-2 rounded-lg bg-background/10 hover:bg-background/20 transition-colors" aria-label="GitHub">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-background/10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/60">
            \u00a9 {new Date().getFullYear()} AKYON. All rights reserved.
          </p>
          <div className="flex space-x-6">
            {footerLinks.legal.map((link) => (
              <Link key={link.label} href={link.href} className="text-sm text-background/60 hover:text-background transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
