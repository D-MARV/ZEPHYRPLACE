export const site = {
  name: "ZEPHYRPLACE",
  tagline: "A place to settle in.",
  displayPhone: "+234 803 324 7888",
  whatsappNumber: "2348033247888",
  whatsappUrl: "https://wa.me/2348033247888",
  navigation: [
    { label: "Listings", href: "/listings" },
    { label: "Shortlets & Events", href: "/shortlets-events" },
    { label: "Annual & Commercial", href: "/rentals-commercial" },
    { label: "About", href: "/about" },
  ],
};

export function whatsappLink(message: string) {
  return `${site.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
