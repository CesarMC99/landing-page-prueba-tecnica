"use client";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ScrollImage() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0.2 1", "0.8 1"],
  });

  // Transformaciones iniciales
  const rawRotateX = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const rawOpacity = useTransform(scrollYProgress, [0, 1], [0.5, 1]);

  // Suavizamos con useSpring
  const rotateX = useSpring(rawRotateX, { stiffness: 50, damping: 20 });
  const opacity = useSpring(rawOpacity, { stiffness: 50, damping: 20 });

  return (
    <motion.img
      ref={ref}
      src="https://framerusercontent.com/images/r5xnlhl9ePRqXV8x3gZxNzH4DhU.png?scale-down-to=2048"
      alt="Imagen con scroll"
      style={{ rotateX, opacity }}
      className="overflow-hidden rounded-2xl shadow-lg shadow-blue-600/10"
    />
  );
}
