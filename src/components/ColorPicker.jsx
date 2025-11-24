import { motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

const ColorPicker = ({ selectedHue, onColorSelect }) => {
  const canvasRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const outerRadius = 120;
    const innerRadius = 80;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw color ring
    for (let angle = 0; angle < 360; angle += 1) {
      const startAngle = ((angle - 0.5) * Math.PI) / 180;
      const endAngle = ((angle + 0.5) * Math.PI) / 180;

      ctx.beginPath();
      ctx.arc(centerX, centerY, outerRadius, startAngle, endAngle);
      ctx.arc(centerX, centerY, innerRadius, endAngle, startAngle, true);
      ctx.closePath();

      const hsl = `hsl(${angle}, 80%, 60%)`;
      ctx.fillStyle = hsl;
      ctx.fill();
    }

    // Draw selection indicator
    const selectedAngle = (selectedHue * Math.PI) / 180;
    const indicatorRadius = (outerRadius + innerRadius) / 2;
    const indicatorX =
      centerX + Math.cos(selectedAngle - Math.PI / 2) * indicatorRadius;
    const indicatorY =
      centerY + Math.sin(selectedAngle - Math.PI / 2) * indicatorRadius;

    ctx.beginPath();
    ctx.arc(indicatorX, indicatorY, 8, 0, 2 * Math.PI);
    ctx.fillStyle = "#14F195";
    ctx.fill();
    ctx.strokeStyle = "#0B0B12";
    ctx.lineWidth = 3;
    ctx.stroke();
  }, [selectedHue]);

  const handleClick = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left - canvas.width / 2;
    const y = event.clientY - rect.top - canvas.height / 2;

    const distance = Math.sqrt(x * x + y * y);
    if (distance >= 80 && distance <= 120) {
      let angle = (Math.atan2(y, x) * 180) / Math.PI + 90;
      if (angle < 0) angle += 360;
      onColorSelect(Math.round(angle));
    }
  };

  return (
    <motion.div
      className="relative"
      whileHover={{ scale: 1.05 }}
      onHoverStart={() => setIsHovering(true)}
      onHoverEnd={() => setIsHovering(false)}
    >
      <canvas
        ref={canvasRef}
        width={240}
        height={240}
        onClick={handleClick}
        className="cursor-pointer rounded-full"
        style={{
          filter: isHovering
            ? "drop-shadow(0 0 20px rgba(20, 241, 149, 0.3))"
            : "none",
          transition: "filter 0.3s ease",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <div className="text-2xl font-bold text-neon-accent">
            {selectedHue}°
          </div>
          <div className="text-sm text-gray-400">HSL Hue</div>
        </div>
      </div>
    </motion.div>
  );
};

export default ColorPicker;
