import {
  House,
  Briefcase,
  Code,
  Brain,
  Trophy,
  Aperture,
  EnvelopeSimple,
  type Icon,
} from "@phosphor-icons/react";

export interface NavItem {
  to: string;
  icon: Icon;
  id: string;
  en: string;
}

export const navItems: NavItem[] = [
  { to: "/", icon: House, id: "Beranda", en: "Home" },
  { to: "/career", icon: Briefcase, id: "Karier", en: "Career" },
  { to: "/projects", icon: Code, id: "Proyek", en: "Projects" },
  { to: "/ai-data", icon: Brain, id: "AI & Data", en: "AI & Data" },
  { to: "/achievements", icon: Trophy, id: "Pencapaian", en: "Achievements" },
  { to: "/activities", icon: Aperture, id: "Aktivitas", en: "Activities" },
  { to: "/contact", icon: EnvelopeSimple, id: "Kontak", en: "Contact" },
];

export function isRouteActive(to: string, pathname: string): boolean {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
}
