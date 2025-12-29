import { Input } from "@/components/ui/input";
import { LucideIcon } from "lucide-react";

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: LucideIcon;
}

export const InputField = ({
  label,
  value,
  onChange,
  placeholder,
  icon: Icon,
}: InputFieldProps) => {
  return (
    <div className="w-full">
      <label className="block font-display text-sm font-medium text-foreground mb-2">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        )}
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full bg-card border-border focus:border-primary focus:ring-primary/20 font-sans text-base placeholder:text-muted-foreground/60 h-12 rounded-xl ${Icon ? "pl-11" : ""}`}
        />
      </div>
    </div>
  );
};
