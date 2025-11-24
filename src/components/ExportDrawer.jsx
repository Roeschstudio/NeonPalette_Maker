import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Download, X } from "lucide-react";
import React, { useState } from "react";

const ExportDrawer = ({ isOpen, onClose, palette }) => {
  const [activeTab, setActiveTab] = useState("json");
  const [copied, setCopied] = useState(false);

  const generateJSON = () => {
    return JSON.stringify(
      {
        palette: palette.map((color, index) => ({
          id: index + 1,
          name: color.name,
          hex: color.hex,
          hsl: color.hsl,
          rgb: color.rgb,
        })),
      },
      null,
      2
    );
  };

  const generateCSS = () => {
    return `:root {
${palette
  .map((color, index) => `  --color-${index + 1}: ${color.hex};`)
  .join("\n")}
}

/* Utility Classes */
${palette
  .map(
    (color, index) => `
.bg-palette-${index + 1} { background-color: var(--color-${index + 1}); }
.text-palette-${index + 1} { color: var(--color-${index + 1}); }
.border-palette-${index + 1} { border-color: var(--color-${index + 1}); }`
  )
  .join("")}`;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadFile = (content, filename) => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const currentContent = activeTab === "json" ? generateJSON() : generateCSS();
  const filename = activeTab === "json" ? "palette.json" : "palette.css";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-neon-bg border-l border-white/10 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Export Palette</h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex mt-4 bg-white/5 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab("json")}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeTab === "json"
                      ? "bg-neon-accent text-neon-bg"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  JSON
                </button>
                <button
                  onClick={() => setActiveTab("css")}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeTab === "css"
                      ? "bg-neon-accent text-neon-bg"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  CSS
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-6 overflow-hidden">
              <div className="h-full bg-white/5 rounded-lg p-4 overflow-auto">
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono">
                  {currentContent}
                </pre>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-white/10">
              <div className="flex gap-3">
                <motion.button
                  onClick={() => copyToClipboard(currentContent)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {copied ? (
                    <>
                      <Check size={16} className="text-neon-accent" />
                      <span className="text-neon-accent">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>Copy</span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  onClick={() => downloadFile(currentContent, filename)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-neon-accent text-neon-bg rounded-lg hover:bg-neon-accent/90 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download size={16} />
                  <span>Download</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ExportDrawer;
