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

    const formatWalletAddress = (address: string) => {
      if (!address) return "@0x...";
      if (address.length <= 10) return `@${address}`;
      return `@${address.slice(0, 6)}...${address.slice(-4)}`;
    };

    return (
      <div
        ref={ref}
        className={`yearbook-card max-w-sm mx-auto ${className}`}
      >
        {/* Card Content */}
        <div className="relative z-10 p-6 pb-0">
          {/* Header with Logo */}
          <div className="flex items-start justify-between mb-8">
            <img
              src={baseLogo}
              alt="Base Logo"
              className="w-12 h-12 rounded-lg"
            />
            <div className="text-right">
              <h3 className="font-display text-lg font-bold text-primary">
                Base <span className="font-normal text-foreground">Southern Africa</span>
              </h3>
              <p className="text-sm text-primary font-medium">Yearbook Member</p>
            </div>
          </div>

          {/* Photo Circle */}
          <div className="flex justify-center mb-6">
            <div className="photo-ring w-40 h-40 rounded-full overflow-hidden bg-secondary">
              {photo ? (
                <img
                  src={photo}
                  alt={`${name}'s yearbook photo`}
                  className="w-full h-full object-cover grayscale"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Your Photo</span>
                </div>
              )}
            </div>
          </div>

          {/* Name & Wallet */}
          <div className="text-center pb-6">
            <h2 className="font-display text-2xl font-bold text-foreground mb-1">
              {name || "Your Name"}
            </h2>
            <p className="text-base-gray font-mono text-sm">
              {formatWalletAddress(walletAddress)}
            </p>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="footer-bar relative z-10 px-6 py-3 flex items-center justify-between">
          <span className="font-display font-semibold text-lg">Year One</span>
          <span className="font-display font-bold text-lg">{currentYear}</span>
        </div>
      </div>
    );
  }
);

YearbookCard.displayName = "YearbookCard";
