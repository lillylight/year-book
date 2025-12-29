import { Input } from "@/components/ui/input";

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const InputField = ({
  label,
  value,
  onChange,
  placeholder,
}: InputFieldProps) => {
  return (
    <div className="w-full">
      <label className="block font-display text-sm font-medium text-foreground mb-2 tracking-wide">
        {label}
      </label>
      <Input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-cream border-gold/30 focus:border-gold focus:ring-gold/20 font-serif text-lg placeholder:text-muted-foreground/50 h-12"
      />
    </div>
  );
};
