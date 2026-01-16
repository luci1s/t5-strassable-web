import { Loader2 } from "lucide-react";

type LoadingSpinnerProps = {
  size?: number;
  className?: string;
};

export function LoadingSpinner({
  size = 32,
  className,
}: LoadingSpinnerProps) {
  return (
    <Loader2
      className={`animate-spin text-muted-foreground ${className}`}
      size={size}
    />
  );
}

