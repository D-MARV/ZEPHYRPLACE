import { findProperty, getPropertyInquiryMessage } from "./properties";

export type ListingCategory =
  | "Suites"
  | "Pool & Lounge"
  | "Family Living"
  | "Commercial";

export type ListingAspect = "portrait" | "landscape" | "tall" | "square";

export type ListingItem = {
  id: string;
  title: string;
  category: ListingCategory;
  location: string;
  specLine: string;
  capacityLabel?: string;
  tenureLabel?: string;
  aspectClass: ListingAspect;
  imageSrc: string;
  imageAlt: string;
  features: string[];
  whatsappMessage: string;
  referralNote: string;
};

// TODO: Replace local image paths with Google Drive direct/export URLs when supplied.
function listingInquiryMessage(id: string): string {
  const property = findProperty(id);
  if (!property) {
    throw new Error(`Listing "${id}" has no matching property inquiry details.`);
  }
  return getPropertyInquiryMessage(property);
}

export const listings: ListingItem[] = [
  {
    id: "shortlet-suite-01",
    title: "Shortlet Suite 01",
    category: "Suites",
    location: "Bodija, Ibadan",
    specLine: "2-Bed, Parlor & Kitchen",
    aspectClass: "portrait",
    imageSrc: "/images/IMG-20261124-WA0022.jpg",
    imageAlt: "Furnished living area in Shortlet Suite 01",
    features: ["Air conditioning", "TV", "Microwave", "Shared pool and gym"],
    whatsappMessage: listingInquiryMessage("shortlet-suite-01"),
    referralNote:
      "A furnished two-bedroom suite with a parlor, kitchen, and shared amenities.",
  },
  {
    id: "shortlet-suite-02",
    title: "Shortlet Suite 02",
    category: "Suites",
    location: "Bodija, Ibadan",
    specLine: "2-Bed, Parlor & Kitchen",
    aspectClass: "landscape",
    imageSrc: "/images/IMG-20261124-WA0040.jpg",
    imageAlt: "Interior of Shortlet Suite 02",
    features: ["Air conditioning", "TV", "Microwave", "Furnished apartment"],
    whatsappMessage: listingInquiryMessage("shortlet-suite-02"),
    referralNote:
      "A separate furnished two-bedroom suite with a parlor and kitchen.",
  },
  {
    id: "shortlet-suite-03",
    title: "Shortlet Suite 03",
    category: "Suites",
    location: "Bodija, Ibadan",
    specLine: "2-Bed, Parlor & Kitchen",
    aspectClass: "tall",
    imageSrc: "/images/IMG-20261124-WA0090.jpg",
    imageAlt: "Interior of Shortlet Suite 03",
    features: ["Air conditioning", "TV", "Microwave", "Furnished apartment"],
    whatsappMessage: listingInquiryMessage("shortlet-suite-03"),
    referralNote:
      "A welcoming furnished two-bedroom apartment with shared guest amenities.",
  },
  {
    id: "pool-gym-bbq-lounge",
    title: "Pool, Gym & BBQ Lounge",
    category: "Pool & Lounge",
    location: "Bodija, Ibadan",
    specLine: "Swimming Pool, Gym & BBQ Lounge",
    capacityLabel: "Up to 200 guests",
    tenureLabel: "Private Events & Access",
    aspectClass: "square",
    imageSrc: "/images/IMG-20261124-WA0066.jpg",
    imageAlt: "Swimming pool in the shared amenity area",
    features: ["Birthdays", "Private gatherings", "Pool", "Gym", "BBQ lounge"],
    whatsappMessage: listingInquiryMessage("pool-gym-bbq-lounge"),
    referralNote:
      "A pool, gym, and BBQ lounge for private gatherings and events of up to 200 guests.",
  },
  {
    id: "family-residence",
    title: "3-Bedroom Family Residence",
    category: "Family Living",
    location: "Bodija, Ibadan",
    specLine: "3-Bed, Family Home",
    tenureLabel: "Annual Tenancy • Details on Request",
    aspectClass: "landscape",
    imageSrc: "/images/IMG-20261124-WA0026.jpg",
    imageAlt: "Bedroom in the ZephyrPlace family residence",
    features: ["Three bedrooms", "Family flat", "Long-term living"],
    whatsappMessage: listingInquiryMessage("family-residence"),
    referralNote:
      "A three-bedroom family residence in Bodija, available for annual tenancy.",
  },
  {
    id: "bodija-warehouse-building",
    title: "Bodija 3-Storey Building & Warehouse",
    category: "Commercial",
    location: "Bodija, Ibadan",
    specLine: "3 Storeys, Downstairs Warehouse",
    tenureLabel: "Commercial / Lease • Specs on Request",
    aspectClass: "tall",
    imageSrc: "/images/IMG_20261124_124820584_HDR.jpg",
    imageAlt: "Exterior of a commercial building in Bodija",
    features: ["Commercial space", "Warehouse", "Business operations", "Lease"],
    whatsappMessage: listingInquiryMessage("bodija-warehouse-building"),
    referralNote:
      "A three-storey Bodija commercial building with a downstairs warehouse.",
  },
];
