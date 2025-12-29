import { useRef, useState } from "react";
import { Camera, Upload, User } from "lucide-react";
import { PhotoCropper } from "./PhotoCropper";

interface PhotoUploadProps {
  photo: string | null;
  onPhotoChange: (photo: string | null) => void;
}

export const PhotoUpload = ({ photo, onPhotoChange }: PhotoUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [showCropper, setShowCropper] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempImage(reader.result as string);
        setShowCropper(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCropComplete = (croppedImage: string) => {
    onPhotoChange(croppedImage);
    setShowCropper(false);
    setTempImage(null);
  };

  const handleCropCancel = () => {
    setShowCropper(false);
    setTempImage(null);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <label className="block font-display text-sm font-medium text-foreground mb-2">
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
        className="w-full group relative overflow-hidden rounded-xl border-2 border-dashed border-primary/30 bg-secondary hover:border-primary hover:bg-base-blue-light transition-all duration-300 aspect-square max-w-[200px] mx-auto flex flex-col items-center justify-center gap-3"
      >
        {photo ? (
          <>
            <img
              src={photo}
              alt="Preview"
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
              <div className="text-primary-foreground flex flex-col items-center gap-2">
                <Camera className="w-8 h-8" />
                <span className="text-sm font-medium">Change Photo</span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div className="text-center px-4">
              <p className="text-foreground font-medium">
                Upload Photo
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Click to browse
              </p>
            </div>
          </>
        )}
      </button>
      
      {showCropper && tempImage && (
        <PhotoCropper
          image={tempImage}
          onCropComplete={handleCropComplete}
          onCancel={handleCropCancel}
        />
      )}
    </div>
  );
};
