/** @format */

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Users,
  Phone,
  Calendar,
  BarChart3,
  Workflow,
  ShieldCheck,
  Link2,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Lead Management",
    desc: "Capture, track, and convert leads faster",
  },
  {
    icon: Users,
    title: "Customer Profiles",
    desc: "All customer data in one unified place",
  },
  {
    icon: Phone,
    title: "Communication Tracking",
    desc: "Track calls, emails, and interactions easily",
  },
  {
    icon: Calendar,
    title: "Tasks & Follow-ups",
    desc: "Never miss a deal with smart reminders",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    desc: "Get real-time insights into your sales",
  },
  {
    icon: Workflow,
    title: "Automation",
    desc: "Automate repetitive work and save time",
  },
  {
    icon: Link2,
    title: "Integrations",
    desc: "Connect with your favorite tools easily",
  },
  {
    icon: ShieldCheck,
    title: "Secure Access",
    desc: "Role-based access with enterprise security",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-5 px-5 inset-0 bg-linear-to-r from-purple-600 via-blue-500 to-indigo-600"
    >
      <div className="text-center mb-16">
        <h3 className="text-4xl md:text-5xl font-bold mb-4">
          Powerful Features for Growth
        </h3>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Everything you need to manage customers, automate workflows, and scale
          your business.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            icon: Users,
            title: "Lead Management",
            desc: "Capture and convert leads faster",
          },
          {
            icon: BarChart3,
            title: "Analytics",
            desc: "Track performance in real-time",
          },
          {
            icon: Calendar,
            title: "Follow-ups",
            desc: "Never miss important tasks",
          },
          {
            icon: Workflow,
            title: "Automation",
            desc: "Automate repetitive workflows",
          },
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="relative bg-zinc-900/60 border border-zinc-800 hover:border-blue-500 rounded-2xl p-6 transition-all duration-300 backdrop-blur-xl overflow-hidden">
                {/* Glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-blue-500/10 blur-2xl"></div>

                <CardContent className="relative z-10 p-0">
                  <Icon className="w-10 h-10 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />

                  <h4 className="text-lg font-semibold mb-2">{item.title}</h4>

                  <p className="text-zinc-400 text-sm">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
