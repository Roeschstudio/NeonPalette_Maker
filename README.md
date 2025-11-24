# NeonPalette Maker

A modern, neon-themed color palette generator built with React, Vite, and Tailwind CSS.

## Features

- **Interactive Color Ring**: Click anywhere on the 360° hue ring to select colors
- **Automatic Palette Generation**: Creates 5 harmonious colors based on your selection
- **Glassmorphism Cards**: Beautiful translucent cards displaying color information
- **Copy to Clipboard**: One-click copying of HEX values and Tailwind classes
- **Export Options**: Export palettes as JSON or CSS with custom properties
- **Smooth Animations**: Powered by Framer Motion for fluid interactions
- **Responsive Design**: Works perfectly on desktop and mobile devices

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icons

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Select a Color**: Click anywhere on the circular color ring to choose a base hue
2. **View Palette**: Five complementary colors will be generated and displayed as cards
3. **Copy Colors**: Click the copy icon on any card to copy the HEX value
4. **Export Palette**: Click the "Export Palette" button to open the export drawer
5. **Choose Format**: Select JSON or CSS format and copy or download your palette

## Color Palette Algorithm

The app generates 5 colors based on your selected hue:

- **Dark**: 90% saturation, 35% lightness
- **Medium Dark**: 85% saturation, 50% lightness
- **Base**: 80% saturation, 60% lightness
- **Light**: 75% saturation, 75% lightness
- **Very Light**: 70% saturation, 85% lightness

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Author

**Christopher Roesch**  
[roeschstudio.com](https://roeschstudio.com)

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Repository

[https://github.com/Roeschstudio/NeonPalette_Maker.git](https://github.com/Roeschstudio/NeonPalette_Maker.git)
