"use client";

import { motion } from "framer-motion";
import {
  RotatingText,
  RotatingTextContainer,
} from "@/components/animate-ui/primitives/texts/rotating";
import {
  BodyBtn,
  ResumeShareBtn,
  SocialBtns,
} from "@/components/ui/main/body-btn";
import { TechStack } from "@/components/ui/main/tech-stack";
import { ReactNode } from "react";
import { Experience } from "./experience";
import { AboutMe } from "./about-me";
import { Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "../button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip";

export function HomeContent({ children }: { children?: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 0, filter: "blur(2px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      className="w-full py-1 px-4 sm:py-3.5 sm:px-0 transition-all"
    >
      <section aria-labelledby="intro-heading">
        <h1
          id="intro-heading"
          className="mt-2 mb-7 flex flex-wrap items-center space-x-2 text-[23px] sm:text-2xl font-bold tracking-wide"
        >
          <span>Hi, I&apos;m Harshil</span>{" "}
          <span className="hidden sm:block">—</span>
          {/* Rotating Text */}
          <span className="inline-flex min-w-80">
            <RotatingTextContainer
              text={[
                "A Frontend Web Developer",
                "A Frontend Mobile Developer",
                "Software Developer",
              ]}
              duration={2800}
              inView
              inViewOnce
            >
              <RotatingText
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="font-bold text-secondary"
              />
            </RotatingTextContainer>
          </span>
        </h1>

        <p className="leading-loose tracking-wide text-black/70 dark:text-white/70">
          I build interactive mobile apps and web apps using
          <span className="ml-0 sm:ml-2">
            {<BodyBtn tech="TypeScript" />} ,
          </span>
          <span> {<BodyBtn tech="Next.js" />} ,</span>
          <span> {<BodyBtn tech="Expo" />} ,</span>
          <span> {<BodyBtn tech="React" />} ,</span>
          <span> {<BodyBtn tech="React Native" />} ,</span>
          <span> {<BodyBtn tech="Tailwind CSS" />} ,</span>
          <span> {<BodyBtn tech="shadcn/ui" />} ,</span>
          <span> {<BodyBtn tech="npm" />} ,</span>
          <span> {<BodyBtn tech="Node.js" />} ,</span>
          <span> {<BodyBtn tech="PostgreSQL" />} . </span>
          With a focus on
          <b className="text-black dark:text-white"> UI </b>
          Design. Enthusiastic about
          <b className="text-black dark:text-white"> Fullstack Development </b>
          with
          <b className="text-black dark:text-white"> Next.js</b>, driven by a
          keen eye for design.
        </p>

        {/* Resume GetInTouch Btn */}
        <div className="mt-5 sm:mt-6 space-x-2">
          <ResumeShareBtn />
        </div>

        {/* Social Btns */}
        <div className="inline-flex mt-5 sm:mt-6">
          <SocialBtns />
        </div>
      </section>

      {/* Stack */}
      <section aria-labelledby="tech-stack-heading" className="mt-5 sm:mt-6">
        <div className="group flex flex-row items-center mb-4">
          <h2 id="tech-stack-heading" className="text-[22px] font-bold">
            Stack
          </h2>

          <Tooltip>
            <TooltipTrigger asChild>
              <Link href="/tech">
                <Button
                  variant="ghost"
                  size="icon"
                  className="cursor-pointer opacity-50 transition-opacity duration-100 group-hover:opacity-100 text-secondary hover:text-primary hover:bg-transparent"
                  sound
                >
                  <LinkIcon style={{ height: 16, width: 16 }} />
                </Button>
              </Link>
            </TooltipTrigger>

            <TooltipContent>
              <p>View Detailed Tech-Stack</p>
            </TooltipContent>
          </Tooltip>
        </div>

        <TechStack />
      </section>

      {/* Experience */}
      <section aria-labelledby="experience-heading" className="mt-5 sm:mt-6">
        <h2 id="experience-heading" className="text-[22px] font-bold mb-4">
          Experience
        </h2>

        <Experience />
      </section>

      {/* About Me */}
      <section aria-labelledby="about-me-heading" className="mt-5 sm:mt-6">
        <p className="text-secondary">About</p>

        <h2 id="about-me-heading" className="text-[22px] font-bold">
          Me
        </h2>
        <AboutMe />
      </section>

      {children}
    </motion.div>
  );
}
