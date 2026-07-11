"use client";

import React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { TECHNOLOGIES } from "@/constants/technologies";
import { useIntersection } from "@/hooks/use-intersection";

export function TechnologiesSection() {
  const { ref, isInView } = useIntersection({ threshold: 0.1 });

  const categories = [...new Set(TECHNOLOGIES.map((t) => t.category))];

  return (
    <section ref={ref} className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="outline" className="mb-4">Tech Stack</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Technologies We Master
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We leverage best-in-class technologies to build solutions that perform, scale, and endure.
          </p>
        </motion.div>

        <div className="space-y-10">
          {categories.map((category) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {TECHNOLOGIES.filter((t) => t.category === category).map((tech) => (
                  <div
                    key={tech.id}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border/50 bg-background hover:border-primary/30 hover:bg-primary/5 transition-all cursor-default"
                  >
                    <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{tech.name.charAt(0)}</span>
                    </div>
                    <span className="text-sm font-medium">{tech.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}