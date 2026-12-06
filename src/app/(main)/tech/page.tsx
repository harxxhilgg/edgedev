"use client";

import {
  backendTechStack,
  dbORMTechStack,
  designContentTechStack,
  developmentEnvironemnt,
  devOpsTechStack,
  frontendTechStack,
  languagesTechStack,
  mobileTechStack,
  testingTechStack,
  versionControlTechStack,
} from "@/components/data";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

const TECH_SECTIONS = [
  {
    id: "languages",
    title: "Programming Languages",
    items: languagesTechStack,
  },
  {
    id: "frontend",
    title: "Frontend Frameworks & Libraries",
    items: frontendTechStack,
  },
  { id: "mobile", title: "Mobile Development", items: mobileTechStack },
  { id: "backend", title: "Backend Development", items: backendTechStack },
  { id: "databases", title: "Databases & ORM", items: dbORMTechStack },
  { id: "testing", title: "Testing & API Tools", items: testingTechStack },
  { id: "devops", title: "DevOps & Cloud", items: devOpsTechStack },
  {
    id: "versioncontrol",
    title: "Version Control & Collaboration",
    items: versionControlTechStack,
  },
  { id: "design", title: "Design & Content", items: designContentTechStack },
  {
    id: "devenvironment",
    title: "Development Environment",
    items: developmentEnvironemnt,
  },
];

export default function Page() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 0, filter: "blur(2px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      className="w-full py-6 md:px-3.5 px-6 transition-all"
    >
      <section aria-labelledby="detailed-technologies">
        <h1
          id="detailed-technologies"
          className="my-4 sm:my-10 text-center gap-x-2 text-4xl font-semibold tracking-tight"
        >
          Technologies & Skills
        </h1>
      </section>

      <Separator orientation="horizontal" className="my-10" />

      <div className="columns-1 md:columns-2 gap-10 space-y-10">
        {TECH_SECTIONS.map((section) => (
          <section
            key={section.id}
            aria-labelledby={section.id}
            className="break-inside-avoid"
          >
            <h2 id={section.id} className="font-semibold text-lg leading-loose">
              {section.title}
            </h2>

            <ul className="space-y-2 mt-2 ml-4 sm:ml-6">
              {section.items.map((tech) => (
                <li key={tech} className="flex gap-4">
                  <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-secondary/70 shrink-0" />

                  <p className="text-muted-foreground">
                    <span className="text-primary text-sm">{tech}</span>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </motion.div>
  );
}
