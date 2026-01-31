"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "We wanted OpenClaw, not a DevOps side-quest. This just worked.",
    role: "Founder",
    initials: "FD",
    color: "bg-violet-100 text-violet-600",
  },
  {
    text: "The monitoring + quick fixes mattered more than the bot itself.",
    role: "Ops / Admin",
    initials: "OA",
    color: "bg-blue-100 text-blue-600",
  },
  {
    text: "We run automations without the whole system collapsing.",
    role: "Growth / RevOps",
    initials: "GR",
    color: "bg-emerald-100 text-emerald-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Clients have to say
          </h2>
          <p className="text-gray-500 text-lg">
            Real feedback from real people who got their virtual employee running
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full bg-gray-50 border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-8">
                  <Quote className="w-8 h-8 text-gray-200 mb-4" />
                  <p className="text-lg text-gray-700 mb-6 font-medium leading-relaxed">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar className={testimonial.color}>
                      <AvatarFallback className={testimonial.color}>
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium text-gray-600">
                      — {testimonial.role}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-sm text-gray-400 mt-8"
        >
          (Replace with real client quotes as you collect them.)
        </motion.p>
      </div>
    </section>
  );
}
