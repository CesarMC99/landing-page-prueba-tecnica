"use client";
import { motion } from "framer-motion";

export default function DragGroup() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="flex h-[300px] w-[400px] items-center justify-center gap-4 overflow-hidden rounded-2xl bg-white p-4 shadow-lg">
        {["🍎", "🍌", "🍇"].map((fruit, i) => (
          <motion.div
            key={i}
            drag
            dragConstraints={{ left: -150, right: 150, top: -100, bottom: 100 }}
            dragElastic={0.6}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="flex h-16 w-16 cursor-grab items-center justify-center rounded-xl bg-purple-400 text-2xl"
          >
            {fruit}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
