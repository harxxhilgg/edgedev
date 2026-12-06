"use client";

import { ProjectItem, projectData } from "@/components/data";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  FunnelIcon,
  GithubLogoIcon,
  GlobeSimpleIcon,
} from "@phosphor-icons/react";
import { Button } from "../button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip";
import { ProjectTechStackBtn } from "../main/body-btn";
import { useState } from "react";
import { Skeleton } from "../skeleton";

const STATUS_STYLES: Record<
  ProjectItem["status"],
  { pill: string; interactive: string; dot: string }
> = {
  Live: {
    pill: "border-green-500/35 bg-green-500/10",
    interactive: "hover:bg-green-500/20 hover:border-green-500/60",
    dot: "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.85)]",
  },
  Building: {
    pill: "border-red-500/35 bg-red-500/10",
    interactive: "hover:bg-red-500/20 hover:border-red-500/60",
    dot: "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]",
  },
  Developed: {
    pill: "border-blue-500/35 bg-blue-500/10",
    interactive: "hover:bg-blue-500/20 hover:border-blue-500/60",
    dot: "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.85)]",
  },
};

export function Project() {
  const totalProjects = projectData.length;
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  return (
    <>
      <div className="flex justify-between items-center">
        <div className="flex gap-1.5 mt-2 mb-6">
          <h2 className="text-xl font-semibold">All Projects</h2>

          <p className="text-sm text-secondary pt-1.5">
            ({totalProjects} projects)
          </p>
        </div>

        <div className="flex items-center text-muted-foreground gap-1.5">
          <FunnelIcon size={16} />

          <p className="text-sm">Most recent</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
        {projectData.map((item) => {
          const isLive = item.status === "Live";
          const statusStyle = STATUS_STYLES[item.status];
          const statusUrl = isLive
            ? item.website || item.github
            : item.github || item.website;

          return (
            <article
              key={item.id}
              className="border rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden"
            >
              {/* Image */}
              <div className="w-full aspect-3/2 relative overflow-hidden h-44 select-none">
                {!loadedImages[item.id] && (
                  <Skeleton className="absolute inset-0 rounded-none" />
                )}

                <Image
                  src={item.image}
                  alt={item.alt}
                  className={`object-cover transition-opacity duration-300 ${loadedImages[item.id] ? "opacity-100" : "opacity-0"}`}
                  onLoad={async () => {
                    // await delay(5000);

                    setLoadedImages((prev) => ({
                      ...prev,
                      [item.id]: true,
                    }));
                  }}
                  height={500}
                  width={500}
                  priority
                />
              </div>

              <div className="w-full px-5 pt-5 pb-5 sm:pb-2 space-y-3">
                {/* Title and Icons */}
                <div className="flex justify-between items-center gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <h3 className="text-lg font-semibold truncate">
                      {item.title}
                    </h3>

                    {item.subProjects && item.subProjects.length > 0 && (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full border text-secondary bg-zinc-100/70 dark:bg-zinc-800/70 shrink-0">
                        +{" "}
                        {item.subProjects.length === 1
                          ? item.subProjects[0].title
                              .replace(item.title, "")
                              .trim() || "Sub-project"
                          : `${item.subProjects.length} Sub-projects`}
                      </span>
                    )}
                  </div>

                  <div className="inline-flex shrink-0">
                    {item.website && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-secondary cursor-pointer hover:bg-transparent"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              window.open(item.website, "_blank");
                            }}
                          >
                            <GlobeSimpleIcon
                              style={{ height: 18, width: 18 }}
                            />
                          </Button>
                        </TooltipTrigger>

                        <TooltipContent>
                          <p className="font-semibold">Website</p>
                        </TooltipContent>
                      </Tooltip>
                    )}

                    {item.github && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-secondary cursor-pointer hover:bg-transparent"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              window.open(item.github, "_blank");
                            }}
                          >
                            <GithubLogoIcon style={{ height: 18, width: 18 }} />
                          </Button>
                        </TooltipTrigger>

                        <TooltipContent>
                          <p className="font-semibold">GitHub</p>
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm line-clamp-3 text-secondary tracking-wide">
                  {item.description || null}
                </p>

                {/* Technologies map */}
                <div>
                  <h4 className="text-sm font-medium text-secondary mt-4 mb-1">
                    Technologies
                  </h4>

                  <div className="-ml-2 line-clamp-1 text-secondary">
                    {item.technologies.map((tech) => (
                      <ProjectTechStackBtn key={tech} tech={tech} />
                    ))}
                  </div>
                </div>

                {/* Web Btn */}
                <div className="flex justify-between items-center mt-4">
                  {statusUrl ? (
                    <a
                      href={statusUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={
                        isLive
                          ? `Open ${item.title}`
                          : `View ${item.title} source on GitHub`
                      }
                      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full border tracking-wide transition-colors ${statusStyle.pill} ${statusStyle.interactive}`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full blink ${statusStyle.dot}`}
                      />
                      <span>{item.status}</span>
                    </a>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full border tracking-wide ${statusStyle.pill}`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full blink ${statusStyle.dot}`}
                      />
                      <span>{item.status}</span>
                    </span>
                  )}

                  <Link
                    href={`/projects/${item.slug}`}
                    className="hidden sm:block"
                  >
                    <Button
                      variant="link"
                      className="hover:no-underline px-0 cursor-pointer text-secondary hover:text-primary"
                      sound
                    >
                      View Details
                      <ArrowRightIcon size={20} />
                    </Button>
                  </Link>
                </div>

                {/* Mobile Btn */}
                <Link href={`/projects/${item.slug}`} className="sm:hidden">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full cursor-pointer text-secondary hover:text-primary mt-1"
                    sound
                  >
                    View Details
                    <ArrowRightIcon />
                  </Button>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
