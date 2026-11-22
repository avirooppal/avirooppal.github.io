"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SiGithub } from "react-icons/si";

import {
  type TechIcon,
  type TechKey,
  type TechItem,
  type Project,
  iconMap,
  techNames,
  projectsData,
} from "@/data/projectsData";

export {
  type TechIcon,
  type TechKey,
  type TechItem,
  type Project,
  iconMap,
  techNames,
  projectsData,
};

export const ProjectCard = ({
  project,
}: {
  project: Project;
}) => {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const router = useRouter();

  const statusColor =
    project.status === "Live"
      ? "bg-emerald-500"
      : project.status === "Open Source"
      ? "bg-sky-500"
      : "bg-amber-500";

  return (
    <div
      className="flex flex-col group cursor-pointer"
      onClick={() => router.push(`/projects/${project.slug}`)}
    >
      {/* Outer Wrapper matching Portfolio-v2 */}
      <motion.div
        className="relative w-full aspect-[1.25] rounded-xl border border-black/5 dark:border-white/5 bg-zinc-50/80 dark:bg-[#09090b]/80 shadow-sm p-3.5 pb-0 flex flex-col overflow-hidden transition-[border-color,box-shadow] duration-200 hover:shadow-md hover:border-black/10 dark:hover:border-white/10 sm:aspect-[1.4] sm:p-4 sm:pb-0"
        initial="rest"
        whileHover="hover"
        animate="rest"
      >
        <div className="flex items-center justify-between z-10 min-h-[24px]">
          <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-zinc-400 dark:text-zinc-500 truncate pr-2">
            {project.previewTag}
          </span>
          {project.hasPin && (
            <div className="w-6 h-6 rounded-[6px] bg-transparent border border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-center text-zinc-400 dark:text-zinc-500 shrink-0">
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 17v5" />
                <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
              </svg>
            </div>
          )}
        </div>

        {/* Ambient Hover Gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.previewAccent} opacity-40 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
        />

        {/* Floating website landing page screenshot sitting at bottom */}
        <motion.div
          className="absolute bottom-0 left-1/2 z-20 h-[78%] w-[86%] origin-bottom rounded-t-[10px] border border-b-0 border-black/10 bg-white p-0 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] dark:border-white/[0.15] dark:bg-[#0a0a0c] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.5)]"
          variants={{
            rest: { y: 0, x: "-50%", scale: 1 },
            hover: { y: 4, x: "-50%", scale: 0.95 },
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {project.previewImage ? (
            <div className="size-full overflow-hidden rounded-t-[9px] relative">
              <Image
                src={project.previewImage}
                alt={`${project.title} landing page`}
                fill
                sizes="(min-width: 768px) 240px, calc(100vw - 2rem)"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div className="size-full overflow-hidden rounded-t-[9px] flex flex-col">
              <div className="flex items-center justify-between px-3 py-2 border-b border-black/5 dark:border-white/[0.08] bg-zinc-50/90 dark:bg-zinc-900/70">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="size-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="size-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                </div>
                <span className="font-mono text-[9px] text-zinc-400 dark:text-zinc-500 truncate max-w-[70%]">
                  {project.slug}.sys
                </span>
              </div>
              <div className="flex-1 p-3 font-mono text-[10px] leading-[1.65] text-zinc-600 dark:text-zinc-300 flex flex-col justify-center gap-0.5 overflow-hidden">
                {project.previewLines.map((line, i) => (
                  <div
                    key={i}
                    className={
                      i === 0
                        ? "font-semibold text-zinc-900 dark:text-zinc-100 truncate"
                        : "text-zinc-500 dark:text-zinc-400 truncate"
                    }
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* Content Area directly below the wrapper */}
      <div className="mt-4 flex flex-col px-0.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0">
          <h3 className="text-[15px] font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
            {project.title}
          </h3>

          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-900/50 w-fit shrink-0">
            <div className={`w-1.5 h-1.5 rounded-full ${statusColor}`} />
            <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              {project.status}
            </span>
          </div>
        </div>

        <p className="mt-2 sm:mt-1.5 text-[13px] text-zinc-500 dark:text-zinc-400 leading-relaxed pr-2">
          {project.description}
        </p>

        <div className="flex items-center justify-between gap-3 mt-3">
          <div className="flex gap-2 flex-wrap">
            {project.tech.map((item) => {
              const key = typeof item === "string" ? item : item.label;
              const isIconItem = typeof item === "string";
              const tooltipText = isIconItem
                ? techNames[item]
                : item.tooltip || item.label;
              const uniqueId = `${project.title}-${key}`;

              return (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => setHoveredTech(uniqueId)}
                  onMouseLeave={() => setHoveredTech(null)}
                >
                  {isIconItem ? (
                    (() => {
                      const TechIcon = iconMap[item];
                      return (
                        <TechIcon className="w-4 h-4 md:w-3.5 md:h-3.5 text-zinc-400 dark:text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors" />
                      );
                    })()
                  ) : (
                    <span className="px-1.5 py-0.5 rounded border border-black/30 dark:border-white/[0.15] text-[9px] text-zinc-500 dark:text-zinc-400 leading-none">
                      {item.label}
                    </span>
                  )}
                  <AnimatePresence>
                    {hoveredTech === uniqueId && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute -top-7 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
                      >
                        <div className="bg-zinc-800 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 text-[10px] px-2 py-0.5 rounded shadow-xl whitespace-nowrap">
                          {tooltipText}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                onClick={(e) => e.stopPropagation()}
                className="text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100 transition-colors"
              >
                <SiGithub className="w-3.5 h-3.5" />
              </a>
            )}
            <div
              className="flex shrink-0 items-center gap-1 text-[11px] font-medium text-zinc-500 transition-colors cursor-pointer group-hover:text-zinc-800 dark:group-hover:text-zinc-200 sm:text-[12px]"
              onClick={(e) => {
                e.stopPropagation();
                if (project.live) window.open(project.live, "_blank");
                else if (project.github) window.open(project.github, "_blank");
                else router.push(`/projects/${project.slug}`);
              }}
            >
              {project.live ? "Live" : "GitHub"}
              <svg
                viewBox="0 0 24 24"
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export function ProjectsGrid() {
  return (
    <div className="flex flex-col relative z-10 w-full">
      {/* Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 md:gap-y-0 pb-10 md:pb-6">
        {projectsData.slice(0, 2).map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {/* Middle Horizontal Line Container */}
      <div className="relative w-full h-0 hidden md:block">
        <div
          className="absolute left-[-100vw] right-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none"
          style={{
            maskImage:
              "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
            WebkitMaskImage:
              "repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)",
          }}
        />
        <div className="absolute top-0 -left-4 w-[2px] h-[2px] bg-black/40 dark:bg-white/[0.25] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />
        <div className="absolute top-0 -right-4 w-[2px] h-[2px] bg-black/40 dark:bg-white/[0.25] translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />
        <div className="absolute top-0 left-1/2 w-[2px] h-[2px] bg-black/40 dark:bg-white/[0.25] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 md:gap-y-0 pt-0 md:pt-6">
        {projectsData.slice(2, 4).map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
