"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, Palette, Code, Rocket, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PROCESS_STEPS } from "@/constants/process";
import { useIntersection } from "@/hooks/use-intersection";

const iconMap: Record<string, React.ElementType> = {
  Search, Palette, Code, Rocket, TrendingUp,
};

export function ProcessSection() {
  const { ref, isInView } = useIntersection({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="outline" className="mb-4">Our Process</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            How We Work
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A proven, iterative process that ensures quality delivery on time and within budget.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-border" />
          
          {PROCESS_STEPS.map((step, index) => {
            const Icon = iconMap[step.icon] || Search;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`flex items-center mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <div className="p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-colors">
                    <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-xs font-bold text-primary uppercase">Step {step.step}</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>
                <div className="hidden md:flex w-10 h-10 rounded-full bg-primary text-primary-foreground items-center justify-center font-bold text-sm shrink-0 z-10">
                  {step.step}
                </div>
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}