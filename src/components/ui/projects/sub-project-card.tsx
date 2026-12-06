"use client";

import { SubProjectItem } from "@/components/data";
import { GithubLogoIcon, GlobeIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { Button } from "../button";

export function SubProjectSection({
  subProjects,
}: {
  subProjects: SubProjectItem[];
}) {
  if (!subProjects || subProjects.length === 0) return null;

  return (
    <div className="mt-6 sm:mt-10 space-y-4">
      <h2 className="mb-4 text-xl sm:text-2xl font-semibold">
        {subProjects.length > 1 ? "Sub-Projects" : "Sub-Project"}
      </h2>

      <div className="space-y-6">
        {subProjects.map((sub) => (
          <div
            key={sub.id}
            className="border-[1.5px] rounded-xl bg-zinc-100/50 dark:bg-zinc-900/50 p-5 space-y-4"
          >
            {sub.image && (
              <div className="relative w-full aspect-4/3 overflow-hidden rounded-lg border select-none">
                <Image
                  src={sub.image}
                  alt={sub.alt || sub.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 660px"
                />
              </div>
            )}

            {/* Header */}
            <div className="flex flex-wrap justify-between items-start gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-lg sm:text-xl font-semibold">
                    {sub.title}
                  </h3>

                  {sub.version &&
                    (sub.website ? (
                      <a
                        href={sub.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View releases on GitHub"
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-2.5 py-0.5 rounded-full border border-green-500/35 bg-green-500/10 hover:bg-green-500/20 hover:border-green-500/60 transition-colors"
                      >
                        <span className="h-2 w-2 rounded-full bg-green-500 blink shadow-[0_0_8px_rgba(34,197,94,0.85)]" />
                        <span>{sub.version}</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-2.5 py-0.5 rounded-full border border-green-500/35 bg-green-500/10">
                        <span className="h-2 w-2 rounded-full bg-green-500 blink shadow-[0_0_8px_rgba(34,197,94,0.85)]" />
                        <span>{sub.version}</span>
                      </span>
                    ))}
                </div>

                {sub.tag && <p className="text-sm text-secondary">{sub.tag}</p>}
              </div>

              <div className="flex flex-wrap gap-2">
                {sub.website && (
                  <Button
                    variant="default"
                    size="sm"
                    className="cursor-pointer"
                    onClick={() => window.open(sub.website, "_blank")}
                  >
                    <GlobeIcon />
                    Releases
                  </Button>
                )}

                {sub.github && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="cursor-pointer"
                    onClick={() => window.open(sub.github, "_blank")}
                  >
                    <GithubLogoIcon />
                    Extension Source
                  </Button>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-secondary tracking-wide">
              {sub.description}
            </p>

            {/* Metadata */}
            {sub.meta && sub.meta.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-lg border bg-background/60">
                {sub.meta.map((item) => (
                  <div key={item.label} className="space-y-0.5">
                    <p className="text-xs text-secondary">{item.label}</p>
                    <p className="text-sm tracking-wide">{item.value}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Features */}
            {sub.feature && sub.feature.length > 0 && (
              <div className="space-y-2.5 pt-1">
                <h4 className="text-sm font-semibold text-foreground">
                  Extension Capabilities
                </h4>

                <ul className="space-y-3 ml-2 sm:ml-4">
                  {sub.feature.map((item, index) => (
                    <li key={index} className="flex gap-3.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary/70 shrink-0" />

                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          {item.title}
                        </span>{" "}
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech Stack (bullet points matching main Tech Stack) */}
            {sub.technologies && sub.technologies.length > 0 && (
              <div className="space-y-2.5 pt-1">
                <h4 className="text-sm font-semibold text-foreground">
                  Extension Tech Stack
                </h4>

                <ul className="space-y-2.5 ml-2 sm:ml-4">
                  {sub.technologies.map((tech, index) => (
                    <li key={index} className="flex gap-3.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary/70 shrink-0" />

                      <p className="text-sm text-secondary">{tech}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
