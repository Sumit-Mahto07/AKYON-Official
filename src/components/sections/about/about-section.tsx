"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useIntersection } from "@/hooks/use-intersection";

const highlights = [
  "AI-first approach to every solution",
  "Full-stack team of 50+ engineers",
  "SOC2 & HIPAA compliant processes",
  "Agile delivery with bi-weekly demos",
  "24/7 production support & monitoring",
  "Proven track record across 12 countries",
];

export function AboutSection() {
  const { ref, isInView } = useIntersection({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="mb-4">About AKYON</Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
              Engineering Excellence, Delivered
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              AKYON is a premium technology studio founded by engineers who believe in building software that matters. We combine deep technical expertise with strategic thinking to deliver solutions that transform businesses.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our team brings experience from Google, Amazon, Meta, and top startups, applying world-class engineering practices to every project we undertake.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Button asChild>
                <Link href="/about">Learn More About Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 via-blue-500/10 to-purple-500/20 flex items-center justify-center border border-primary/10">
              <div className="text-center p-8">
                <div className="text-6xl font-black bg-gradient-to-br from-primary to-purple-500 bg-clip-text text-transparent">5+</div>
                <div className="text-lg font-medium text-muted-foreground mt-2">Years of Excellence</div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-background/80 border border-border/50">
                    <div className="text-2xl font-bold">150+</div>
                    <div className="text-xs text-muted-foreground">Projects</div>
                  </div>
                  <div className="p-4 rounded-xl bg-background/80 border border-border/50">
                    <div className="text-2xl font-bold">50+</div>
                    <div className="text-xs text-muted-foreground">Engineers</div>
                  </div>
                  <div className="p-4 rounded-xl bg-background/80 border border-border/50">
                    <div className="text-2xl font-bold">98%</div>
                    <div className="text-xs text-muted-foreground">Satisfaction</div>
                  </div>
                  <div className="p-4 rounded-xl bg-background/80 border border-border/50">
                    <div className="text-2xl font-bold">40+</div>
                    <div className="text-xs text-muted-foreground">AI Models</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}