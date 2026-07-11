import React from "react";
import { Badge } from "@/components/ui/badge";

export default function TermsPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <Badge variant="outline" className="mb-4">Legal</Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Terms of Service</h1>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <p className="text-lg"><strong>Last updated:</strong> July 1, 2026</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">1. Acceptance of Terms</h2>
            <p>By accessing and using the AKYON website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">2. Services</h2>
            <p>AKYON provides technology consulting, software development, AI/ML solutions, and related services as described on our website. Specific service terms are defined in individual project agreements.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">3. Intellectual Property</h2>
            <p>Unless otherwise specified in a project agreement, all intellectual property rights in deliverables transfer to the client upon full payment. AKYON retains rights to general methodologies, frameworks, and tools developed independently.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">4. Confidentiality</h2>
            <p>Both parties agree to maintain the confidentiality of proprietary information shared during the course of our engagement. This obligation survives the termination of any agreement.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">5. Limitation of Liability</h2>
            <p>AKYON&apos;s total liability for any claims arising from our services shall not exceed the fees paid for the specific project giving rise to the claim. We are not liable for indirect, incidental, or consequential damages.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">6. Warranties</h2>
            <p>We warrant that our services will be performed in a professional manner consistent with industry standards. We provide a 90-day warranty on all deliverables for defects in materials and workmanship.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">7. Termination</h2>
            <p>Either party may terminate an engagement with 30 days&apos; written notice. Client shall pay for all work completed through the termination date.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">8. Governing Law</h2>
            <p>These terms are governed by the laws of the State of California, United States. Any disputes shall be resolved through binding arbitration in San Francisco, CA.</p>

            <h2 className="text-2xl font-bold text-foreground mt-8">9. Contact</h2>
            <p>For questions about these Terms of Service, please contact us at legal@akyon.tech.</p>
          </div>
        </div>
      </section>
    </div>
  );
}