export const BUSINESS = {
  name: "Royal Fitness Club",
  branch: "Branch 3",
  branchLabel: "Branch 03",
  location: "Alnoor Town, Farooq Colony, Walton Road",
  whatsapp: "+92 327 9311193",
  whatsappLink: "https://wa.me/923279311193",
  instagram: "@royalfitnessclublhr",
  instagramLink: "https://www.instagram.com/royalfitnessclublhr/",
  mapsLink: "https://share.google/evTZ1RKxqHGBuYrjb",
} as const;

export function whatsappLink(message: string) {
  return `${BUSINESS.whatsappLink}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Membership", href: "#membership" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;
