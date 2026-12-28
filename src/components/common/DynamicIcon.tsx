import { CodeIcon, type IconWeight } from "@phosphor-icons/react";
import {
  PHOSPHOR_ICON_MAP,
  SIMPLE_ICON_MAP,
} from "@/shared/constants/icon.constant";

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
  weight?: IconWeight;
  useBrandColor?: boolean;
}

export function DynamicIcon({
  name,
  className = "text-primary",
  size = 24,
  weight,
  useBrandColor = false,
}: DynamicIconProps) {
  if (!name) {
    return <CodeIcon size={size} className={className} weight={weight} />;
  }

  // 1. Cek Phosphor Icons
  const PhosphorIcon = PHOSPHOR_ICON_MAP[name];
  if (PhosphorIcon) {
    return <PhosphorIcon size={size} className={className} weight={weight} />;
  }

  // 2. Cek Simple Icons
  const simpleKey = name.startsWith("si")
    ? name
    : `si${name.charAt(0).toUpperCase()}${name.slice(1)}`;

  const simpleIcon = SIMPLE_ICON_MAP[simpleKey] || SIMPLE_ICON_MAP[name];

  if (simpleIcon && simpleIcon.path) {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={`fill-current shrink-0 ${className}`}
        style={useBrandColor ? { color: `#${simpleIcon.hex}` } : undefined}
      >
        <title>{simpleIcon.title}</title>
        <path d={simpleIcon.path} />
      </svg>
    );
  }

  // Fallback default icon
  return <CodeIcon size={size} className={className} weight={weight} />;
}
