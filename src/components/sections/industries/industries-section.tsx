"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Landmark, ShoppingCart, GraduationCap, Factory, Truck, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { INDUSTRIES } from "@/constants/industries";
import { useIntersection } from "@/hooks/use-intersection";

const iconMap: Record<string, React.ElementType> = {
  Heart, Landmark, ShoppingCart, GraduationCap, Factory, Truck,
};

export function IndustriesSection() {
  const { ref, isInView } = useIntersection({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="outline" className="mb-4">Industries</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Deep Domain Expertise
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We understand the unique challenges and compliance requirements of each industry we serve.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry, index) => {
            const Icon = iconMap[industry.icon] || Heart;
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={industry.href} className="group block p-6 rounded-2xl border border-border/50 hover:border-primary/30 hover:bg-muted/50 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{industry.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{industry.description}</p>
                  <div className="mt-4 flex items-center text-sm font-medium text-primary">
                    Explore <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
