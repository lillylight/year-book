import { useState, useRef } from "react";
import { toPng } from "html-to-image";
import { Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { YearbookCard } from "@/components/YearbookCard";
import { PhotoUpload } from "@/components/PhotoUpload";
import { InputField } from "@/components/InputField";
import { toast } from "sonner";

const Index = () => {
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [showCard, setShowCard] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!photo) {
      toast.error("Please upload your photo");
      return;
    }
    setShowCard(true);
    toast.success("Your yearbook card is ready!");
  };

  const handleDownload = async () => {
    if (cardRef.current === null) return;

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#fdfcfa",
      });
      const link = document.createElement("a");
      link.download = `${name.replace(/\s+/g, "-").toLowerCase()}-yearbook-card.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Card downloaded successfully!");
    } catch (error) {
      console.error("Error downloading card:", error);
      toast.error("Failed to download card");
    }
  };

  const handleReset = () => {
    setShowCard(false);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Decorative Background Pattern */}
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23722F37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative container mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <header className="text-center mb-12 md:mb-16 animate-fade-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-gold text-3xl">✦</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-burgundy-dark tracking-tight">
              Yearbook Card
            </h1>
            <span className="text-gold text-3xl">✦</span>
          </div>
          <div className="h-px w-48 mx-auto bg-gradient-to-r from-transparent via-gold to-transparent mb-4" />
          <p className="font-serif text-xl text-muted-foreground max-w-lg mx-auto">
            Create your elegant, professional yearbook card in seconds
          </p>
        </header>

        {!showCard ? (
          /* Input Form */
          <div className="max-w-md mx-auto space-y-8 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <div className="bg-card rounded-xl p-6 md:p-8 shadow-card border border-gold/20">
              <div className="space-y-6">
                <InputField
                  label="Your Name"
                  value={name}
                  onChange={setName}
                  placeholder="Enter your full name"
                />
                <PhotoUpload photo={photo} onPhotoChange={setPhoto} />
              </div>

              <Button
                onClick={handleGenerate}
                className="w-full mt-8 h-14 text-lg font-display bg-burgundy hover:bg-burgundy-dark text-cream shadow-elevated transition-all duration-300 hover:shadow-glow"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Generate My Card
              </Button>
            </div>
          </div>
        ) : (
          /* Generated Card Display */
          <div className="animate-scale-in">
            <YearbookCard ref={cardRef} name={name} photo={photo} />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Button
                onClick={handleDownload}
                className="h-12 px-8 font-display bg-burgundy hover:bg-burgundy-dark text-cream shadow-card transition-all duration-300"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Card
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="h-12 px-8 font-display border-gold text-burgundy hover:bg-gold/10 transition-all duration-300"
              >
                Create New Card
              </Button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center">
          <div className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-gold/50 to-transparent mb-4" />
          <p className="font-serif text-sm text-muted-foreground">
            Preserve your memories with elegance
          </p>
        </footer>
      </div>
    </main>
  );
};

export default Index;
