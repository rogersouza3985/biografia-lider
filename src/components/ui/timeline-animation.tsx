
'use client';

import { motion } from "framer-motion";
import { ElementType, ReactNode } from "react";

export function TimelineContent({
  children,
  as = "div",
  animationNum = 0,
  timelineRef,
  customVariants,
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  animationNum?: number;
  timelineRef?: any;
  customVariants?: any;
  className?: string;
}) {
  const Component = motion(as as any);
  return (
    <Component
      variants={customVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      custom={animationNum}
      className={className}
    >
      {children}
    </Component>
  );
}
