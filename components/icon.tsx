"use client";

import {
  ArrowRight,
  Check,
  Clock3,
  Coins,
  ImageIcon,
  Layers3,
  ShieldCheck,
  Sparkles,
  WandSparkles,
  Zap,
} from "lucide-react";

const icons = {
  arrowRight: ArrowRight,
  check: Check,
  clock: Clock3,
  coins: Coins,
  image: ImageIcon,
  layers: Layers3,
  shield: ShieldCheck,
  sparkles: Sparkles,
  wand: WandSparkles,
  zap: Zap,
};

export type IconName = keyof typeof icons;

export function Icon({
  name,
  className,
  "aria-hidden": ariaHidden = true,
}: {
  name: IconName;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}) {
  const Component = icons[name];
  return <Component className={className} aria-hidden={ariaHidden} />;
}
