import ArrowRight from '@lucide/astro/icons/arrow-right';
import Clock from '@lucide/astro/icons/clock';
import Heart from '@lucide/astro/icons/heart';
import House from '@lucide/astro/icons/house';
import IceCreamCone from '@lucide/astro/icons/ice-cream-cone';
import MapIcon from '@lucide/astro/icons/map';
import MapPin from '@lucide/astro/icons/map-pin';
import Menu from '@lucide/astro/icons/menu';
import Navigation from '@lucide/astro/icons/navigation';
import Sparkles from '@lucide/astro/icons/sparkles';
import Users from '@lucide/astro/icons/users';
import X from '@lucide/astro/icons/x';

/** Ícones Lucide usados no site. */
export const icons = {
  'arrow-right': ArrowRight,
  clock: Clock,
  heart: Heart,
  house: House,
  'ice-cream': IceCreamCone,
  map: MapIcon,
  'map-pin': MapPin,
  menu: Menu,
  navigation: Navigation,
  sparkles: Sparkles,
  users: Users,
  x: X,
} as const;

export type IconName = keyof typeof icons;
