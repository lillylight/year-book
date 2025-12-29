import { useState, useRef } from "react";
import { toPng } from "html-to-image";
import { Download, Sparkles, User, Wallet, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { YearbookCard } from "@/components/YearbookCard";
import { PhotoUpload } from "@/components/PhotoUpload";
import { InputField } from "@/components/InputField";
import { toast } from "sonner";
import baseLogo from "@/assets/base-logo.png";

const Index = () => {
  const [name, setName] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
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
    toast.success("Your year book card is ready!");
  };

  const handleDownload = async () => {
    if (cardRef.current === null) return;

    try {
      const element = cardRef.current;
      
      // Wait for all images to fully load
      const images = element.querySelectorAll('img');
      await Promise.all(
        Array.from(images).map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            // Force reload if needed
            if (!img.complete) {
              img.src = img.src;
            }
          });
        })
      );

      // Wait 1 second to ensure everything is fully rendered
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Find the card container
      const cardContainer = (element.closest('.animate-scale-in') || element.parentElement) as HTMLElement;
      
      const dataUrl = await toPng(cardContainer, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#f3f4f6",
        width: cardContainer.offsetWidth,
        height: element.offsetHeight + 60, // Use just card height, not full container
        style: {
          margin: '0',
          padding: '30px 0 0 0',
          backgroundColor: '#f3f4f6'
        },
        filter: (node) => {
          // Filter out button elements
          if (node.nodeType === 1) {
            const element = node as Element;
            // Exclude buttons and their containers
            if (element.tagName === 'BUTTON' || 
                element.classList?.contains('flex') && element.querySelector('button')) {
              return false;
            }
          }
          return true;
        }
      });
      
      const link = document.createElement("a");
      link.download = `${name.replace(/\s+/g, "-").toLowerCase()}-base-year-book.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("Card downloaded successfully!");
    } catch (error) {
      console.error("Error downloading card:", error);
      toast.error("Failed to download card. Please try again.");
    }
  };

  const handleReset = () => {
    setShowCard(false);
  };

  return (
    <main className="min-h-screen" style={{ backgroundColor: "#f3f4f6" }}>
      <div className="container mx-auto px-4 py-8 md:py-16">
        {/* Header */}
        <header className="text-center mb-10 md:mb-14 animate-fade-up">
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full scale-150" />
              <img src={baseLogo} alt="Base Logo" className="relative w-16 h-16 rounded-2xl shadow-elevated" />
            </div>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-3">
            <span className="text-primary">Based</span> Southern Africa
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Create your official year book member card
          </p>
        </header>

        {!showCard ? (
          /* Input Form */
          <div className="max-w-md mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-elevated border border-border">
              <div className="space-y-6">
                <InputField
                  label="Your Name"
                  value={name}
                  onChange={setName}
                  placeholder="Enter your full name"
                  icon={User}
                />
                <InputField
                  label="Wallet Address"
                  value={walletAddress}
                  onChange={setWalletAddress}
                  placeholder="0xAbC123...4567 (optional)"
                  icon={Wallet}
                />
                <PhotoUpload photo={photo} onPhotoChange={setPhoto} />
              </div>

              <Button
                onClick={handleGenerate}
                className="w-full mt-8 h-14 text-base font-display font-semibold bg-primary hover:bg-base-blue-dark text-primary-foreground shadow-blue transition-all duration-300 rounded-xl"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Card
              </Button>
            </div>
          </div>
        ) : (
          /* Generated Card Display */
          <div className="animate-scale-in">
            <YearbookCard
              ref={cardRef}
              name={name}
              walletAddress={walletAddress}
              photo={photo}
            />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Button
                onClick={handleDownload}
                className="h-12 px-8 font-display font-semibold bg-primary hover:bg-base-blue-dark text-primary-foreground shadow-blue transition-all duration-300 rounded-xl"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Card
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="h-12 px-8 font-display font-medium border-primary text-primary hover:bg-primary/10 transition-all duration-300 rounded-xl"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Create New
              </Button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-14 text-center">
          <p className="text-sm text-muted-foreground">
            <span className="text-primary">Based</span> Southern Africa • Year One • {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </main>
  );
};

export default Index;
