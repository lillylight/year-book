import { useRef } from "react";
import { Camera, Upload } from "lucide-react";

interface PhotoUploadProps {
  photo: string | null;
  onPhotoChange: (photo: string | null) => void;
}

export const PhotoUpload = ({ photo, onPhotoChange }: PhotoUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onPhotoChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <label className="block font-display text-sm font-medium text-foreground mb-2 tracking-wide">
        Your Photo
      </label>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        type="button"
        onClick={handleClick}
        className="w-full group relative overflow-hidden rounded-lg border-2 border-dashed border-gold/50 bg-cream hover:border-gold hover:bg-cream-dark transition-all duration-300 aspect-[4/3] flex flex-col items-center justify-center gap-3"
      >
        {photo ? (
          <>
            <img
              src={photo}
              alt="Preview"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-burgundy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="text-cream flex flex-col items-center gap-2">
                <Camera className="w-8 h-8" />
                <span className="font-serif text-sm">Change Photo</span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
              <Upload className="w-8 h-8 text-gold" />
            </div>
            <div className="text-center">
              <p className="font-serif text-foreground text-lg">
                Click to upload your photo
              </p>
              <p className="font-serif text-muted-foreground text-sm mt-1">
                JPG, PNG or WEBP
              </p>
            </div>
          </>
        )}
      </button>
    </div>
  );
};
