"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Briefcase, GraduationCap, Award } from "lucide-react";

export default function About() {
  const skills = [
    "User Research",
    "Wireframing & Prototyping",
    "Visual Design",
    "Design Systems",
    "Interaction Design",
    "Usability Testing",
    "Figma",
    "Adobe Creative Suite",
    "HTML/CSS",
  ];

  const experience = [
    {
      company: "Tech Company",
      role: "Senior Product Designer",
      period: "2022 - Present",
      description: "Leading design initiatives for core product features",
    },
    {
      company: "Design Studio",
      role: "Product Designer",
      period: "2020 - 2022",
      description: "Designed digital experiences for various clients",
    },
    {
      company: "Startup Inc",
      role: "Junior Designer",
      period: "2018 - 2020",
      description: "Contributed to early-stage product development",
    },
  ];

  return (
    <div className="pt-32 pb-20 px-6 lg:px-8 relative overflow-hidden">
      {/* Playful background elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-primary/10 via-accent/10 to-pink/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-gradient-to-tr from-pink/10 via-accent/10 to-primary/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-accent">About Me</span>
          </h1>
          <p className="text-xl text-foreground/70 leading-relaxed">
            I'm a product designer passionate about creating intuitive and
            delightful digital experiences. 🎨
            <br />
            With over 6 years of experience, I've helped companies transform
            their products through user-centered design. 💡
          </p>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-secondary">
            <Image
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&h=675&fit=crop"
              alt="Profile"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Experience Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-gradient-to-br from-primary/20 via-accent/20 to-pink/20 rounded-lg">
              <Briefcase className="text-primary" size={28} />
            </div>
            <h2 className="text-3xl font-semibold text-foreground">
              Experience
            </h2>
          </div>

          <div className="space-y-8">
            {experience.map((job, index) => (
              <div
                key={index}
                className="border-l-2 border-primary/30 pl-6 pb-8 last:pb-0"
              >
                <h3 className="text-xl font-semibold text-foreground">
                  {job.role}
                </h3>
                <p className="text-primary font-medium mb-2">{job.company}</p>
                <p className="text-sm text-foreground/50 mb-3">{job.period}</p>
                <p className="text-foreground/70">{job.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-gradient-to-br from-primary/20 via-accent/20 to-pink/20 rounded-lg">
              <Award className="text-primary" size={28} />
            </div>
            <h2 className="text-3xl font-semibold text-foreground">
              Skills & Tools
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="px-4 py-2 bg-gradient-to-r from-secondary to-primary/10 text-foreground rounded-lg font-medium hover:from-primary hover:via-accent hover:to-pink hover:text-white transition-all cursor-default shadow-sm hover:shadow-md"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-gradient-to-br from-primary/20 via-accent/20 to-pink/20 rounded-lg">
              <GraduationCap className="text-primary" size={28} />
            </div>
            <h2 className="text-3xl font-semibold text-foreground">
              Education
            </h2>
          </div>

          <div className="border-l-2 border-primary/30 pl-6">
            <h3 className="text-xl font-semibold text-foreground">
              Bachelor of Design
            </h3>
            <p className="text-primary font-medium mb-2">Design University</p>
            <p className="text-sm text-foreground/50">2014 - 2018</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
