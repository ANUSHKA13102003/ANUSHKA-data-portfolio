import { DomainAccent } from "@/types/portfolio";

export const ACCENT_STYLES: Record<
  DomainAccent,
  {
    text: string;
    bgSoft: string;
    border: string;
    dot: string;
    badge: string;
    solid: string;
    hex: string;
  }
> = {
  cobalt: {
    text: "text-cobalt",
    bgSoft: "bg-cobalt/[0.08]",
    border: "border-cobalt/25",
    dot: "bg-cobalt",
    badge: "bg-cobalt/[0.1] text-cobalt border-cobalt/20",
    solid: "bg-cobalt text-white",
    hex: "#3657E8",
  },
  teal: {
    text: "text-teal-deep",
    bgSoft: "bg-teal/[0.1]",
    border: "border-teal/30",
    dot: "bg-teal",
    badge: "bg-teal/[0.12] text-teal-deep border-teal/25",
    solid: "bg-teal text-white",
    hex: "#5D938B",
  },
  coral: {
    text: "text-coral-deep",
    bgSoft: "bg-coral/[0.1]",
    border: "border-coral/30",
    dot: "bg-coral",
    badge: "bg-coral/[0.12] text-coral-deep border-coral/25",
    solid: "bg-coral text-ink",
    hex: "#F07862",
  },
  amber: {
    text: "text-amber-deep",
    bgSoft: "bg-amber/[0.14]",
    border: "border-amber/35",
    dot: "bg-amber",
    badge: "bg-amber/[0.16] text-amber-deep border-amber/30",
    solid: "bg-amber text-ink",
    hex: "#E4AA53",
  },
};
