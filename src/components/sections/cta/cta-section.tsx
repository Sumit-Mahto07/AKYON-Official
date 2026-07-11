"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIntersection } from "@/hooks/use-intersection";

export function CTASection() {
  const { ref, isInView } = useIntersection({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-blue-600 to-purple-700" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm mb-6">
            <Sparkles className="h-4 w-4" />
            Ready to Transform?
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Let&apos;s Build Something Extraordinary Together
          </h2>
          <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
            Whether you&apos;re a startup with a bold vision or an enterprise seeking digital transformation, we&apos;re ready to help you succeed.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="xl" variant="secondary" className="bg-white text-primary hover:bg-white/90" asChild>
              <Link href="/contact">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
              <Link href="/projects">View Our Portfolio</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}