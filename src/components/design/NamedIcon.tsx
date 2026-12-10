import type { SVGProps } from "react";
import { HeartLineIcon, LeafIcon, PeopleIcon, SproutIcon, SunIcon } from "@/components/ui/Icons";

const icons = {
  sprout: SproutIcon,
  leaf: LeafIcon,
  people: PeopleIcon,
  sun: SunIcon,
  heart: HeartLineIcon,
} as const;

export type IconName = keyof typeof icons;

/** Renders one of the design's line icons by name (lets content files stay plain data). */
export default function NamedIcon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  const Icon = icons[name];
  return <Icon {...props} />;
}
