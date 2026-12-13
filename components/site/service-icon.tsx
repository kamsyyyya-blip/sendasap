import {
  Bike,
  GraduationCap,
  Plane,
  Search,
  Ship,
  Truck,
  type LucideIcon,
} from "lucide-react";

import type { ServiceIcon as ServiceIconName } from "@/lib/site";

const icons: Record<ServiceIconName, LucideIcon> = {
  procurement: Search,
  ship: Ship,
  plane: Plane,
  truck: Truck,
  bike: Bike,
  coaching: GraduationCap,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = icons[name] ?? Search;
  return <Icon aria-hidden className={className} strokeWidth={1.6} />;
}
