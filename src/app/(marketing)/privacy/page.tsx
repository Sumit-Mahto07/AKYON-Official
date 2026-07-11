import React from "react";
import { Badge } from "@/components/ui/badge";

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <Badge variant="outline" className="mb-4">Legal</Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Privacy Policy</h1>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <p className="text-lg"><strong>Last updated:</strong> July 1, 2026</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">1. Information We Collect</h2>
            <p>We collect information you provide directly to us, such as when you fill out a contact form, subscribe to our newsletter, or communicate with us. This may include your name, email address, company name, phone number, and project details.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">2. How We Use Your Information</h2>
            <p>We use the information we collect to provide, maintain, and improve our services; communicate with you about projects and opportunities; send newsletters and marketing communications (with your consent); and comply with legal obligations.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">3. Data Security</h2>
            <p>We implement industry-standard security measures to protect your personal information. All data is encrypted in transit and at rest. We conduct regular security audits and maintain SOC2 compliance.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">4. Data Sharing</h2>
            <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as necessary to provide our services or as required by law.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8" id="cookies">5. Cookies</h2>
            <p>We use cookies and similar tracking technologies to improve your browsing experience, analyze site traffic, and understand where our visitors are coming from. You can control cookie preferences through your browser settings.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">6. Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal information. You may also object to processing or request data portability. To exercise these rights, contact us at privacy@akyon.tech.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">7. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at privacy@akyon.tech or write to us at our San Francisco office.</p>
          </div>
        </div>
      </section>
    </div>
  );
}