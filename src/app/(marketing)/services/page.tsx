"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, Globe, Smartphone, Cloud, BarChart3, Shield, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { SERVICES } from "@/constants/services";

const iconMap: Record<string, React.ElementType> = {
  Brain, Globe, Smartphone, Cloud, BarChart3, Shield,
};

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <Badge variant="outline" className="mb-4">Our Services</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Technology Solutions That{" "}
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                Drive Growth
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              From AI strategy to production deployment, we provide end-to-end technology services that transform your business.
            </p>
          </motion.div>

          <div className="space-y-20">
            {SERVICES.map((service, index) => {
              const Icon = iconMap[service.icon] || Brain;
              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="scroll-mt-24"
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                    <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold mb-4">{service.title}</h2>
                      <p className="text-lg text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                      <div className="space-y-3 mb-8">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-3">
                            <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                            <span className="text-sm font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <Button asChild>
                        <Link href="/contact">
                          Discuss Your Project <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                    <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                      <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-primary/10 via-blue-500/5 to-purple-500/10 border border-primary/10 flex items-center justify-center">
                        <Icon className="h-20 w-20 text-primary/30" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}