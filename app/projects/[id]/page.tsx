"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-32 pb-20 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Projects
          </Link>
        </motion.div>

        {/* Project Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                {project.title}
              </h1>
              <p className="text-xl text-foreground/70">{project.description}</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
              View Live
              <ExternalLink size={18} />
            </button>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <div>
              <span className="text-foreground/50 block mb-1">Category</span>
              <span className="text-foreground font-medium">{project.category}</span>
            </div>
            <div>
              <span className="text-foreground/50 block mb-1">Year</span>
              <span className="text-foreground font-medium">{project.year}</span>
            </div>
            <div>
              <span className="text-foreground/50 block mb-1">Tags</span>
              <div className="flex gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-foreground font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-secondary">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Project Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-12"
        >
          {/* Overview */}
          <section>
            <h2 className="text-3xl font-semibold text-foreground mb-6">Overview</h2>
            <p className="text-foreground/70 text-lg leading-relaxed">
              This project focused on creating a seamless user experience that addresses key pain points 
              identified through extensive user research. The design process involved multiple iterations, 
              user testing sessions, and close collaboration with stakeholders to ensure the final product 
              met both user needs and business objectives.
            </p>
          </section>

          {/* Challenge */}
          <section>
            <h2 className="text-3xl font-semibold text-foreground mb-6">The Challenge</h2>
            <p className="text-foreground/70 text-lg leading-relaxed">
              Users were struggling with complex workflows and unclear navigation patterns. The existing 
              interface had low engagement rates and high drop-off points. Our goal was to simplify the 
              experience while maintaining all necessary functionality and improving overall user satisfaction.
            </p>
          </section>

          {/* Process Images */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-secondary">
              <Image
                src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&h=600&fit=crop"
                alt="Design process"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-secondary">
              <Image
                src="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=600&fit=crop"
                alt="User research"
                fill
                className="object-cover"
              />
            </div>
          </section>

          {/* Solution */}
          <section>
            <h2 className="text-3xl font-semibold text-foreground mb-6">The Solution</h2>
            <p className="text-foreground/70 text-lg leading-relaxed mb-6">
              We redesigned the entire user flow with a focus on clarity and efficiency. Key improvements included:
            </p>
            <ul className="space-y-3 text-foreground/70 text-lg">
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">•</span>
                Simplified navigation with clear information hierarchy
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">•</span>
                Intuitive onboarding flow to reduce user confusion
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">•</span>
                Responsive design optimized for all device sizes
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">•</span>
                Accessibility improvements to ensure inclusive design
              </li>
            </ul>
          </section>

          {/* Results */}
          <section className="bg-secondary rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-semibold text-foreground mb-8">Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">45%</div>
                <p className="text-foreground/70">Increase in user engagement</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">60%</div>
                <p className="text-foreground/70">Reduction in support tickets</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">4.8/5</div>
                <p className="text-foreground/70">Average user satisfaction</p>
              </div>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
