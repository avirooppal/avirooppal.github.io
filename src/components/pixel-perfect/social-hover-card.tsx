"use client";

import React, { useState } from "react";
import * as HoverCard from "@radix-ui/react-hover-card";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface SocialProfile {
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  location: string;
  banner?: boolean;
  stats: {
    label: string;
    value: string | number;
  }[];
}

const socialProfiles: Record<string, SocialProfile> = {
  GitHub: {
    name: "Aviroop Pal",
    handle: "avirooppal",
    avatar: "/avatar.jpg",
    bio: "AI Engineer • Real-time multimodal AI systems, LLM eval & scalable backends.",
    location: "Kolkata, India (UTC +05:30)",
    stats: [
      { value: "AI / ML", label: "Focus" },
      { value: "Open", label: "to Work" },
    ],
  },
  Twitter: {
    name: "Aviroop Pal",
    handle: "@obhisaysavi",
    avatar: "/avatar.jpg",
    banner: true,
    bio: "AI Engineer building Sanctum, Vanta, NeuroSleepNet & real-time voice systems.",
    location: "Kolkata, West Bengal, India",
    stats: [
      { value: "AI", label: "Systems" },
      { value: "LLMs", label: "Research" },
    ],
  },
  LinkedIn: {
    name: "Aviroop Pal",
    handle: "in/aviroop-pal",
    avatar: "/avatar.jpg",
    banner: true,
    bio: "AI Engineer • PyTorch, TensorFlow, FastAPI, Docker • B.Tech CSE @ Adamas University.",
    location: "Kolkata, West Bengal, India",
    stats: [
      { value: "5", label: "Internships" },
      { value: "8.0", label: "GPA" },
    ],
  },
};

interface SocialHoverCardProps {
  socialName: string;
  children: React.ReactNode;
}

export default function SocialHoverCard({
  socialName,
  children,
}: SocialHoverCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const profile = socialProfiles[socialName];

  if (!profile) {
    return <>{children}</>;
  }

  return (
    <HoverCard.Root
      open={isOpen}
      onOpenChange={setIsOpen}
      openDelay={80}
      closeDelay={120}
    >
      <HoverCard.Trigger asChild>
        <span className="inline-block">{children}</span>
      </HoverCard.Trigger>
      <AnimatePresence>
        {isOpen && (
          <HoverCard.Portal forceMount>
            <HoverCard.Content
              asChild
              forceMount
              side="bottom"
              align="center"
              sideOffset={8}
              className="z-50 select-none outline-none"
            >
              <motion.div
                initial={{ opacity: 0, y: 4, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 3, scale: 0.985 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "w-[230px] sm:w-[250px] rounded-xl shadow-2xl backdrop-blur-md overflow-hidden",
                  "bg-white/95 dark:bg-[#0c0c0e]/95 border border-black/5 dark:border-white/5",
                  "text-zinc-900 dark:text-zinc-100 select-none"
                )}
              >
                {socialName === "GitHub" ? (
                  <div className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative shrink-0">
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-black/5 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900">
                          <Image
                            src={profile.avatar}
                            alt={profile.name}
                            width={48}
                            height={48}
                            className="w-full h-full object-cover object-[50%_62%] scale-[1.25]"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col min-w-0">
                        <h3 className="text-[13.5px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50 truncate leading-tight">
                          {profile.name}
                        </h3>
                        <span className="text-[11.5px] mt-0.5 leading-none text-zinc-400 dark:text-zinc-500 font-mono">
                          {profile.handle}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3">
                      <p className="text-[12px] leading-relaxed text-zinc-800 dark:text-zinc-300">
                        {profile.bio}
                      </p>
                    </div>

                    {profile.location && (
                      <div className="mt-2.5 flex items-center gap-1.5">
                        <svg
                          viewBox="0 0 24 24"
                          className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <span className="text-[10.5px] text-zinc-400 dark:text-zinc-500">
                          {profile.location}
                        </span>
                      </div>
                    )}

                    {profile.stats.length > 0 && (
                      <div className="mt-3.5 flex items-center gap-5 text-[12px] text-zinc-400 dark:text-zinc-500 pt-3 border-t border-black/5 dark:border-white/5">
                        {profile.stats.map((stat, i) => (
                          <div key={i} className="flex items-center gap-1">
                            <span className="font-extrabold text-zinc-950 dark:text-zinc-100">
                              {stat.value}
                            </span>
                            <span className="text-zinc-400 dark:text-zinc-500">
                              {stat.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="relative w-full h-[64px] overflow-hidden bg-zinc-900">
                      <Image
                        src="/header-banner.jpg"
                        alt=""
                        width={250}
                        height={64}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="p-3.5 pt-0">
                      <div className="relative h-9 mb-1.5">
                        <div className="absolute -top-7 left-0 w-14 h-14 rounded-full overflow-hidden border-2 border-white dark:border-[#0c0c0e] bg-zinc-100 dark:bg-zinc-900 shadow-sm shrink-0">
                          <Image
                            src={profile.avatar}
                            alt={profile.name}
                            width={56}
                            height={56}
                            className="w-full h-full object-cover object-[50%_62%] scale-[1.25]"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col min-w-0">
                        <h3 className="text-[13.5px] font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 truncate leading-none">
                          {profile.name}
                        </h3>
                        <span className="text-[10.5px] text-zinc-400 dark:text-zinc-500 font-mono mt-0.5 leading-none">
                          {profile.handle}
                        </span>
                      </div>

                      <div className="mt-2.5">
                        <p className="text-[12px] leading-[16px] text-zinc-600 dark:text-zinc-300 font-sans">
                          {profile.bio}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center gap-1">
                        <svg
                          viewBox="0 0 24 24"
                          className="w-2.5 h-2.5 text-zinc-400 dark:text-zinc-500 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <span className="text-[10.5px] text-zinc-400 dark:text-zinc-500">
                          {profile.location}
                        </span>
                      </div>

                      <div className="mt-3.5 flex items-center gap-4 text-[11.5px] text-zinc-400 dark:text-zinc-500 border-t border-black/5 dark:border-white/5 pt-2.5">
                        {profile.stats.map((stat, i) => (
                          <div key={i} className="flex items-center gap-1">
                            <span className="font-extrabold text-zinc-950 dark:text-zinc-100">
                              {stat.value}
                            </span>
                            <span className="text-zinc-400 dark:text-zinc-500">
                              {stat.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </HoverCard.Content>
          </HoverCard.Portal>
        )}
      </AnimatePresence>
    </HoverCard.Root>
  );
}
