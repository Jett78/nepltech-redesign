"use client";
import { motion } from "framer-motion";
import React from "react";

/**
 * BlurText-style heading (React Bits): each word starts blurred and
 * resolves into focus with a stagger when the heading scrolls into view.
 */
const BlurText = ({
  text,
  accentWords = [],
  className = "",
}: {
  text: string;
  accentWords?: string[];
  className?: string;
}) => {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55, delay: i * 0.09, ease: "easeOut" }}
          className={`inline-block ${accentWords.includes(word) ? "text-primarymain" : ""}`}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
};

export default BlurText;
