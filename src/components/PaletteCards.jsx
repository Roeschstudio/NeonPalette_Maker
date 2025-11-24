import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import React, { useState } from "react";

const PaletteCard = ({ color, index }) => {
  const [copied, setCopied] = useState("");

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(""), 2000);
  };

  const getTailwindClass = (hex) => {
    // Simplified Tailwind class generation
    const colorMap = {
      red: ["#ef4444", "#dc2626", "#b91c1c"],
      orange: ["#f97316", "#ea580c", "#c2410c"],
      yellow: ["#eab308", "#ca8a04", "#a16207"],
      green: ["#22c55e", "#16a34a", "#15803d"],
      blue: ["#3b82f6", "#2563eb", "#1d4ed8"],
      purple: ["#a855f7", "#9333ea", "#7c3aed"],
      pink: ["#ec4899", "#db2777", "#be185d"],
    };

    // Simple color matching (in real app, you'd use a more sophisticated algorithm)
    return `bg-${color.name}-500`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -50, scale: 0.9 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.1 }}
      className="relative group"
    >
      <div
        className="w-full h-24 rounded-lg backdrop-blur-[12px] border border-white/10 p-4 flex items-center justify-between"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          boxShadow: copied ? "0 0 20px rgba(20, 241, 149, 0.4)" : "none",
          transition: "box-shadow 0.3s ease",
        }}
      >
        {/* Color Preview */}
        <div
          className="w-12 h-12 rounded-lg border-2 border-white/20"
          style={{ backgroundColor: color.hex }}
        />

        {/* Color Info */}
        <div className="flex-1 ml-4">
          <div className="text-sm font-semibold text-white">
            {color.hex.toUpperCase()}
          </div>
          <div className="text-xs text-gray-400">
            {getTailwindClass(color.hex)}
          </div>
        </div>

        {/* Copy Buttons */}
        <div className="flex gap-2">
          <motion.button
            onClick={() => copyToClipboard(color.hex, "hex")}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{
              outline: copied === "hex" ? "2px solid #14F195" : "none",
              animation: copied === "hex" ? "pulse 1s ease-in-out" : "none",
            }}
          >
            {copied === "hex" ? (
              <Check size={16} className="text-neon-accent" />
            ) : (
              <Copy size={16} className="text-gray-400" />
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const PaletteCards = ({ palette }) => {
  return (
    <div className="w-full max-w-md space-y-4">
      <AnimatePresence mode="wait">
        {palette.map((color, index) => (
          <PaletteCard
            key={`${color.hex}-${index}`}
            color={color}
            index={index}
          />
        ))}
      </AnimatePresence>

      {palette.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-gray-500 py-12"
        >
          <div className="text-lg mb-2">No palette generated</div>
          <div className="text-sm">
            Click on the color ring to create a palette
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default PaletteCards;
