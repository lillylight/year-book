import { forwardRef, useState, useEffect } from "react";
import baseLogo from "@/assets/base-logo.png";

interface YearbookCardProps {
  name: string;
  walletAddress: string;
  photo: string | null;
  className?: string;
}

export const YearbookCard = forwardRef<HTMLDivElement, YearbookCardProps>(
  ({ name, walletAddress, photo, className = "" }, ref) => {
    const currentYear = new Date().getFullYear();
    const [dominantColor, setDominantColor] = useState("#3b82f6");

    // Base logo rainbow colors palette
    const baseColors = [
      { r: 255, g: 87, b: 34, hex: "#ff5722", name: "red-orange" },
      { r: 255, g: 193, b: 7, hex: "#ffc107", name: "yellow" },
      { r: 76, g: 175, b: 80, hex: "#4caf50", name: "green" },
      { r: 33, g: 150, b: 243, hex: "#2196f3", name: "blue" },
      { r: 63, g: 81, b: 181, hex: "#3f51b5", name: "indigo" },
      { r: 156, g: 39, b: 176, hex: "#9c27b0", name: "purple" }
    ];

    // Extract dominant color from image and map to Base logo colors
    useEffect(() => {
      if (!photo) {
        setDominantColor("#3b82f6");
        return;
      }

      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.src = photo;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        const colorCounts: { [key: string]: number } = {};

        // Sample every 10th pixel for performance
        for (let i = 0; i < pixels.length; i += 40) {
          const r = pixels[i];
          const g = pixels[i + 1];
          const b = pixels[i + 2];
          const a = pixels[i + 3];

          if (a < 125) continue; // Skip transparent pixels

          // Find closest Base logo color
          let minDistance = Infinity;
          let closestColor = baseColors[0];

          baseColors.forEach(baseColor => {
            const distance = Math.sqrt(
              Math.pow(r - baseColor.r, 2) +
              Math.pow(g - baseColor.g, 2) +
              Math.pow(b - baseColor.b, 2)
            );
            if (distance < minDistance) {
              minDistance = distance;
              closestColor = baseColor;
            }
          });

          const key = closestColor.name;
          colorCounts[key] = (colorCounts[key] || 0) + 1;
        }

        // Get most frequent Base logo color
        const sortedColors = Object.entries(colorCounts)
          .sort(([, a], [, b]) => b - a);

        if (sortedColors.length > 0) {
          const dominantColorName = sortedColors[0][0];
          const dominantBaseColor = baseColors.find(c => c.name === dominantColorName);
          if (dominantBaseColor) {
            setDominantColor(dominantBaseColor.hex);
          }
        }
      };
    }, [photo]);

    return (
      <div
        ref={ref}
        className={`mx-auto bg-white rounded-2xl overflow-hidden relative ${className}`}
        style={{ 
          width: "400px", 
          minHeight: "500px",
          maxHeight: "fit-content",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 25px 50px -12px rgba(0, 0, 0, 0.15)",
          border: "1px solid rgba(0,0,0,0.08)",
          backgroundColor: "#ffffff"
        }}
      >
        {/* Grainy texture background */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            mixBlendMode: "multiply"
          }}
        />

        {/* Card Content */}
        <div className="relative z-10 p-8 pb-0">
          {/* Header with Logo */}
          <div className="flex items-start justify-between mb-10">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
              <img
                src={baseLogo}
                alt="Base Logo"
                className="relative w-14 h-14 rounded-xl shadow-lg"
              />
            </div>
            <div className="text-right">
              <h3 
                className="text-xl"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: "900"
                }}
              >
                <span className="text-primary">Base</span>{" "}
                <span className="text-foreground">Southern Africa</span>
              </h3>
              <p 
                className="text-primary mt-0.5"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: "700"
                }}
              >
                Year Book Member
              </p>
            </div>
          </div>
        </div>

        {/* Divider line below header - full width */}
        <div 
          style={{
            width: "100%",
            height: "1px",
            background: "rgba(0,0,0,0.12)"
          }}
        />

        {/* Card Content continued */}
        <div className="relative z-10 p-8 pt-10">
          {/* Photo Square with Base Logo Gradient Border */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              {/* Photo container with Base logo gradient colors */}
              <div 
                className="relative rounded-lg overflow-hidden"
                style={{
                  width: "176px",
                  height: "176px",
                  padding: "2px",
                  background: "transparent",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)"
                }}
              >
                {/* Base logo colored pixel pattern overlay */}
                <div 
                  className="absolute inset-0 pointer-events-none rounded-lg"
                  style={{
                    backgroundImage: `
                      repeating-linear-gradient(0deg, transparent, transparent 2px, #ff572220 2px, #ff572220 4px),
                      repeating-linear-gradient(90deg, transparent, transparent 2px, #ffc10720 2px, #ffc10720 4px),
                      repeating-linear-gradient(45deg, transparent, transparent 2px, #4caf5020 2px, #4caf5020 4px),
                      repeating-linear-gradient(-45deg, transparent, transparent 2px, #2196f320 2px, #2196f320 4px),
                      repeating-linear-gradient(30deg, transparent, transparent 3px, #9c27b015 3px, #9c27b015 6px)
                    `,
                    backgroundSize: "4px 4px, 4px 4px, 6px 6px, 6px 6px, 8px 8px"
                  }}
                />
                <div className="relative w-full h-full rounded-lg overflow-hidden bg-white">
                  {photo ? (
                    <img
                      src={photo}
                      alt={`${name} year book photo`}
                      className="w-full h-full object-cover"
                      style={{ objectFit: "cover", objectPosition: "center center" }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-secondary">
                      <span className="text-muted-foreground text-sm">Your Photo</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Name & Wallet */}
        <div className="relative z-10 px-8 pb-10">
          <div className="text-center">
            <h2 
              className="mb-2 tracking-tight"
              style={{
                fontSize: "32px",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: "900",
                color: "#1e40af",
                textTransform: "uppercase",
                letterSpacing: "-0.02em"
              }}
            >
              {name || "Your Name"}
            </h2>
            {walletAddress && (
              <p 
                className="font-bold text-sm tracking-wide"
                style={{
                  fontFamily: "'JetBrains Mono', 'Fira Code', 'SF Mono', monospace",
                  color: "#4b5563",
                  letterSpacing: "0.05em",
                  fontWeight: "600"
                }}
              >
                {walletAddress}
              </p>
            )}
            {!walletAddress && (
              <p className="text-gray-500 text-sm">Base Community Member</p>
            )}
          </div>
        </div>

        {/* Divider line before footer */}
        <div 
          style={{
            width: "100%",
            height: "1px",
            background: "rgba(0,0,0,0.12)"
          }}
        />

        {/* Deep Blue Footer Bar with Grainy Texture */}
        <div 
          className="relative z-10 flex items-center justify-between text-white overflow-hidden"
          style={{
            padding: "18px 24px",
            borderRadius: "0 0 20px 20px",
            background: "linear-gradient(180deg, #1e40af 0%, #1e3a8a 45%, #172554 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -1px 0 rgba(0,0,0,0.18)",
            fontSize: "15px",
            fontWeight: "500"
          }}
        >
          {/* Subtle grain texture overlay */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              borderRadius: "inherit",
              backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "3px 3px"
            }}
          />
          
          {/* Left side - Year One */}
          <div className="flex items-center relative z-10">
            <span 
              className="font-bold text-xl"
              style={{ 
                fontFamily: "'Inter', sans-serif"
              }}
            >
              Year One
            </span>
          </div>
          
          {/* Right side - Year */}
          <div className="flex items-center relative z-10">
            <span 
              className="font-bold text-2xl"
              style={{ 
                fontFamily: "'Inter', sans-serif"
              }}
            >
              {currentYear}
            </span>
          </div>
        </div>
      </div>
    );
  }
);

YearbookCard.displayName = "YearbookCard";
