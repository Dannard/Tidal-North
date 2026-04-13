"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function ParallaxImage({ src, alt }: { src: string; alt: string }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -64]);

  return (
    <div className="relative h-[50vh] min-h-[380px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
    </div>
  );
}
