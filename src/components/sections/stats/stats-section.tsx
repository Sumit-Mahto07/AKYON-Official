"use client";

import React from "react";
import { motion } from "framer-motion";
import { STATS } from "@/constants/stats";
import { useIntersection } from "@/hooks/use-intersection";

export function StatsSection() {
  const { ref, isInView } = useIntersection({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-black">
                {stat.prefix}{stat.value}{stat.suffix}
              </div>
              <div className="text-sm mt-2 text-primary-foreground/80">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
