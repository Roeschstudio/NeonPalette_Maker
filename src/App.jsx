import { motion } from "framer-motion";
import React, { useState } from "react";
import ColorPicker from "./components/ColorPicker";
import ExportDrawer from "./components/ExportDrawer";
import PaletteCards from "./components/PaletteCards";
import { generatePalette } from "./utils/colorUtils";

function App() {
  const [selectedHue, setSelectedHue] = useState(180);
  const [palette, setPalette] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleColorSelect = (hue) => {
    setSelectedHue(hue);
    const newPalette = generatePalette(hue);
    setPalette(newPalette);
  };

  return (
    <div className="min-h-screen bg-neon-bg text-white overflow-hidden">
      {/* Header */}
      <header className="p-6 text-center">
        <h1 className="text-3xl font-bold text-neon-accent mb-2">
          NeonPalette Maker
        </h1>
        <p className="text-gray-400">
          Click the color ring to generate stunning palettes
        </p>
      </header>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-120px)]">
        {/* Color Picker Section */}
        <div className="flex-1 flex items-center justify-center p-6">
          <ColorPicker
            selectedHue={selectedHue}
            onColorSelect={handleColorSelect}
          />
        </div>

        {/* Palette Cards Section */}
        <div className="flex-1 flex items-center justify-center p-6">
          <PaletteCards palette={palette} />
        </div>
      </div>

      {/* Export Button */}
      <motion.button
        onClick={() => setIsDrawerOpen(true)}
        className="fixed bottom-6 right-6 bg-neon-accent text-neon-bg px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-neon-accent/25 transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        disabled={palette.length === 0}
      >
        Export Palette
      </motion.button>

      {/* Export Drawer */}
      <ExportDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        palette={palette}
      />
    </div>
  );
}

export default App;
