// Convert HSL to HEX
export const hslToHex = (h, s, l) => {
  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};

// Convert HSL to RGB
export const hslToRgb = (h, s, l) => {
  s /= 100;
  l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0,
    g = 0,
    b = 0;

  if (0 <= h && h < 60) {
    r = c;
    g = x;
    b = 0;
  } else if (60 <= h && h < 120) {
    r = x;
    g = c;
    b = 0;
  } else if (120 <= h && h < 180) {
    r = 0;
    g = c;
    b = x;
  } else if (180 <= h && h < 240) {
    r = 0;
    g = x;
    b = c;
  } else if (240 <= h && h < 300) {
    r = x;
    g = 0;
    b = c;
  } else if (300 <= h && h < 360) {
    r = c;
    g = 0;
    b = x;
  }

  r = Math.round((r + m) * 255);
  g = Math.round((g + m) * 255);
  b = Math.round((b + m) * 255);

  return `rgb(${r}, ${g}, ${b})`;
};

// Get color name based on hue
export const getColorName = (hue) => {
  const colorNames = [
    { min: 0, max: 15, name: "red" },
    { min: 15, max: 45, name: "orange" },
    { min: 45, max: 75, name: "yellow" },
    { min: 75, max: 150, name: "green" },
    { min: 150, max: 210, name: "cyan" },
    { min: 210, max: 270, name: "blue" },
    { min: 270, max: 330, name: "purple" },
    { min: 330, max: 360, name: "red" },
  ];

  const colorName = colorNames.find(
    (color) => hue >= color.min && hue < color.max
  );
  return colorName ? colorName.name : "red";
};

// Generate a 5-color palette based on selected hue
export const generatePalette = (baseHue) => {
  const palette = [];

  // Generate 5 colors with different lightness and saturation variations
  const variations = [
    { hue: baseHue, saturation: 90, lightness: 35 }, // Dark
    { hue: baseHue, saturation: 85, lightness: 50 }, // Medium Dark
    { hue: baseHue, saturation: 80, lightness: 60 }, // Base
    { hue: baseHue, saturation: 75, lightness: 75 }, // Light
    { hue: baseHue, saturation: 70, lightness: 85 }, // Very Light
  ];

  variations.forEach((variation, index) => {
    const hex = hslToHex(
      variation.hue,
      variation.saturation,
      variation.lightness
    );
    const rgb = hslToRgb(
      variation.hue,
      variation.saturation,
      variation.lightness
    );
    const hsl = `hsl(${variation.hue}, ${variation.saturation}%, ${variation.lightness}%)`;
    const name = getColorName(variation.hue);

    palette.push({
      hex,
      rgb,
      hsl,
      name: `${name}-${index + 1}`,
    });
  });

  return palette;
};
