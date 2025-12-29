import { forwardRef } from "react";

interface YearbookCardProps {
  name: string;
  photo: string | null;
  className?: string;
}

export const YearbookCard = forwardRef<HTMLDivElement, YearbookCardProps>(
  ({ name, photo, className = "" }, ref) => {
    const currentYear = new Date().getFullYear();

    return (
      <div
        ref={ref}
        className={`yearbook-frame rounded-lg p-8 max-w-md mx-auto ${className}`}
      >
        {/* Decorative Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-gold text-2xl">❧</span>
            <span className="font-display text-sm tracking-[0.3em] uppercase text-burgundy">
              Class of {currentYear}
            </span>
            <span className="text-gold text-2xl">❧</span>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        {/* Photo Frame */}
        <div className="relative mb-6">
          <div className="photo-frame rounded-sm overflow-hidden aspect-[3/4] bg-cream-dark">
            {photo ? (
              <img
                src={photo}
                alt={`${name}'s yearbook photo`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-muted-foreground font-serif text-lg italic">
                  Your Photo
                </span>
              </div>
            )}
          </div>
          
          {/* Corner Decorations */}
          <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-gold" />
          <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-gold" />
          <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-gold" />
          <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-gold" />
        </div>

        {/* Name Section */}
        <div className="text-center decorative-border py-4">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-burgundy-dark tracking-wide">
            {name || "Your Name"}
          </h2>
        </div>

        {/* Decorative Footer */}
        <div className="mt-6 text-center">
          <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent mb-4" />
          <p className="font-serif text-sm text-muted-foreground italic">
            "The future belongs to those who believe in the beauty of their dreams."
          </p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <span className="text-gold">✦</span>
            <span className="font-display text-xs tracking-[0.2em] uppercase text-burgundy/70">
              Memories Forever
            </span>
            <span className="text-gold">✦</span>
          </div>
        </div>
      </div>
    );
  }
);

YearbookCard.displayName = "YearbookCard";
