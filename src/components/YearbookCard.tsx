import { forwardRef } from "react";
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

    return (
      <div
        ref={ref}
        className={`yearbook-card max-w-sm mx-auto ${className}`}
      >
        {/* Gradient Border Effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary via-blue-400 to-primary opacity-100" style={{ padding: "3px" }}>
          <div className="absolute inset-[3px] rounded-[14px] bg-card" />
        </div>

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
              <h3 className="font-display text-xl font-bold">
                <span className="text-primary">Base</span>{" "}
                <span className="text-foreground">Southern Africa</span>
              </h3>
              <p className="text-primary font-semibold mt-0.5">Yearbook Member</p>
            </div>
          </div>

          {/* Photo Circle with Glow */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              {/* Outer glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-blue-400 rounded-full blur-lg opacity-40 scale-110" />
              {/* Photo ring */}
              <div className="relative photo-ring w-44 h-44 rounded-full overflow-hidden bg-gradient-to-br from-secondary to-muted p-1">
                <div className="w-full h-full rounded-full overflow-hidden bg-card">
                  {photo ? (
                    <img
                      src={photo}
                      alt={`${name}'s yearbook photo`}
                      className="w-full h-full object-cover"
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

          {/* Name & Wallet */}
          <div className="text-center pb-8">
            <h2 className="font-display text-3xl font-bold text-foreground mb-2 tracking-tight">
              {name || "Your Name"}
            </h2>
            {walletAddress && (
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary/80 rounded-full">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-base-gray font-mono text-sm">
                  {walletAddress}
                </p>
              </div>
            )}
            {!walletAddress && (
              <p className="text-muted-foreground text-sm">Base Community Member</p>
            )}
          </div>
        </div>

        {/* Footer Bar */}
        <div className="footer-bar relative z-10 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 bg-white/30 rounded-full" />
            <span className="font-display font-bold text-xl tracking-wide">Year One</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-2xl">{currentYear}</span>
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <span className="text-lg">🌍</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

YearbookCard.displayName = "YearbookCard";
