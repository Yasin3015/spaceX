import type { IconType } from "react-icons";

export function AppIcon({
  icon: Icon,
  className = "h-4 w-4",
  ariaHidden = true,
}: {
  icon: IconType;
  className?: string;
  ariaHidden?: boolean;
}) {
  return <Icon className={className} aria-hidden={ariaHidden} />;
}
