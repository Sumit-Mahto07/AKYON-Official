"use client";

import React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { PARTNERS } from "@/constants/partners";
import { useIntersection } from "@/hooks/use-intersection";

export function PartnersSection() {
  const { ref, isInView } = useIntersection({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-16 lg:py-24 border-y border-border/50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4">Partners & Certifications</Badge>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Trusted Technology Partners
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {PARTNERS.map((partner, index) => (
            <motion.a
              key={partner.id}
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex items-center justify-center p-4 rounded-xl border border-border/30 hover:border-primary/30 hover:bg-muted/50 transition-all h-20"
            >
              <span className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
                {partner.name}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
