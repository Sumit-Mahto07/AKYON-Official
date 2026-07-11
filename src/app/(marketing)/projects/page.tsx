"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PROJECTS } from "@/constants/projects";

export default function ProjectsPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <Badge variant="outline" className="mb-4">Our Work</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Projects That{" "}
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                Deliver Results
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Explore our portfolio of transformative solutions across industries.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full group overflow-hidden">
                  <div className="h-56 bg-gradient-to-br from-primary/20 via-blue-500/10 to-purple-500/20 flex items-center justify-center">
                    <span className="text-5xl font-bold text-primary/30">{project.title.charAt(0)}</span>
                  </div>
                  <CardContent className="p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="secondary">{project.industry}</Badge>
                      <span className="text-sm text-muted-foreground">{project.client}</span>
                    </div>
                    <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p>
                    <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-muted/50 mb-6">
                      {project.results.map((result) => (
                        <div key={result.metric} className="text-center">
                          <div className="text-xl font-bold text-primary">{result.value}</div>
                          <div className="text-xs text-muted-foreground mt-1">{result.description}</div>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.services.map((service) => (
                        <Badge key={service} variant="outline" className="text-xs">{service}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}