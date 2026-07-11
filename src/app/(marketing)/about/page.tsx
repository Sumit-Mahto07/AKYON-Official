"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Globe, ExternalLink, Share2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TEAM_MEMBERS } from "@/constants/team";
import { STATS } from "@/constants/stats";

const values = [
  { title: "Engineering Excellence", description: "We hold ourselves to the highest technical standards in every line of code we write." },
  { title: "Client Partnership", description: "We treat every client relationship as a long-term partnership, not a transaction." },
  { title: "Innovation First", description: "We stay at the cutting edge of technology to deliver solutions that future-proof our clients." },
  { title: "Radical Transparency", description: "Open communication, honest timelines, and no hidden surprises throughout every project." },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <Badge variant="outline" className="mb-4">About Us</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Built by Engineers,{" "}
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                For Innovators
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              AKYON is a premium technology studio founded with a mission to make world-class engineering accessible to businesses of all sizes.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="text-center p-4 rounded-2xl bg-muted/50"
              >
                <div className="text-2xl md:text-3xl font-bold text-primary">{stat.prefix}{stat.value}{stat.suffix}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Story */}
          <div className="max-w-4xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="prose prose-lg text-muted-foreground space-y-4">
                <p>
                  Founded in 2021, AKYON emerged from a simple observation: too many businesses were struggling to access the caliber of engineering talent needed to build truly transformative technology solutions.
                </p>
                <p>
                  Our founding team\u2014veterans of Google, Amazon, and Meta\u2014set out to create a technology studio that combines big-tech engineering rigor with the agility and personal attention of a boutique firm.
                </p>
                <p>
                  Today, we&apos;re a team of 50+ engineers, designers, and strategists serving clients across 12 countries. From AI-powered healthcare platforms to high-frequency trading engines, we&apos;ve delivered 150+ projects that drive real business outcomes.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold mb-8 text-center"
            >
              Our Values
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <CheckCircle2 className="h-6 w-6 text-primary mb-3" />
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold mb-8 text-center"
            >
              Leadership Team
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {TEAM_MEMBERS.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="text-center h-full">
                    <CardContent className="p-6">
                      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold text-primary">{member.name.charAt(0)}</span>
                      </div>
                      <h3 className="font-semibold">{member.name}</h3>
                      <p className="text-sm text-primary font-medium">{member.role}</p>
                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{member.bio}</p>
                      <div className="flex items-center justify-center gap-2 mt-4">
                        {member.social.linkedin && (
                          <a href={member.social.linkedin} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
                            <Globe className="h-4 w-4 text-muted-foreground" />
                          </a>
                        )}
                        {member.social.twitter && (
                          <a href={member.social.twitter} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
                            <Share2 className="h-4 w-4 text-muted-foreground" />
                          </a>
                        )}
                        {member.social.github && (
                          <a href={member.social.github} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
                            <ExternalLink className="h-4 w-4 text-muted-foreground" />
                          </a>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}