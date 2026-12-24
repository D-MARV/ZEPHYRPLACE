export type PropertyCategory = "shortlet" | "event" | "annual" | "sale";

export type PropertyImage = {
  src: string;
  alt: string;
  placeholder?: boolean;
};

export type Property = {
  slug: string;
  title: string;
  category: PropertyCategory;
  categoryLabel: string;
  priceLabel?: string;
  bedrooms?: number;
  bathrooms?: number;
  location: string;
  summary: string;
  description: string;
  practicalDetails: {
    availability: string;
    terms: string;
    viewing: string;
  };
  specs: string[];
  amenities: string[];
  images: PropertyImage[];
};

const inquiryFollowUps: Record<PropertyCategory, string> = {
  shortlet:
    "Please share current availability for my preferred dates and booking terms. Private viewings are not offered; please share the property information available before booking.",
  event:
    "Please confirm availability for my preferred date, event packages and access details. Private walkthroughs are not offered; I can share my event date, time, event type and guest count.",
  annual:
    "Please share current availability, annual rent and tenancy terms. Private viewings are not offered; please share the property information available before applying.",
  sale:
    "Please share current availability, property specifications and lease or acquisition terms. Private viewings are not offered.",
};

export function getPropertyInquiryFollowUp(category: PropertyCategory): string {
  return inquiryFollowUps[category];
}

export function getPropertyInquiryMessage(
  property: Pick<Property, "title" | "category">,
): string {
  return `Hello ZephyrPlace, I would like to inquire about ${property.title}. ${getPropertyInquiryFollowUp(property.category)}`;
}

const image = (name: string, alt: string): PropertyImage => ({
  src: `/images/${name}`,
  alt,
});
export const properties: Property[] = [
  {
    slug: "shortlet-suite-01",
    title: "Shortlet Suite 01",
    category: "shortlet",
    categoryLabel: "Furnished shortlet",
    location: "Bodija, Ibadan",
    summary: "A considered two-bedroom stay with room to slow down.",
    description:
      "Settle into a fully furnished two-bedroom apartment with a welcoming parlour, a practical kitchen and the everyday comforts of home. Guests can also enjoy the shared pool, gym and barbecue lounge.",
    practicalDetails: {
      availability:
        "Current availability is confirmed by the team. Share your preferred dates and guest count.",
      terms:
        "Booking terms are confirmed directly with the team. Payment, cancellation, check-in and shared-amenity access terms are not published here; confirm them with the team before booking.",
      viewing:
        "Private viewings are not offered. Contact the team for current availability and the information available before booking.",
    },
    specs: ["2 bedrooms", "Furnished", "Shared amenities"],
    amenities: ["Air conditioning", "Television", "Microwave", "Kitchen", "Parlour", "Swimming pool", "Gym", "BBQ lounge"],
    images: [
      image("IMG-20261124-WA0022.jpg", "Living room in a furnished ZephyrPlace apartment"),
      image("IMG-20261124-WA0026.jpg", "Bedroom in a furnished ZephyrPlace apartment"),
      image("IMG-20261124-WA0028.jpg", "Interior detail in Suite 01"),
      image("IMG-20261124-WA0030.jpg", "Apartment interior in Suite 01"),
      image("IMG-20261124-WA0032.jpg", "A room in Suite 01"),
      image("IMG-20261124-WA0036.jpg", "Furnished apartment interior"),
      image("IMG-20261124-WA0038.jpg", "Additional view of Suite 01"),
    ],
  },
  {
    slug: "shortlet-suite-02",
    title: "Shortlet Suite 02",
    category: "shortlet",
    categoryLabel: "Furnished shortlet",
    location: "Bodija, Ibadan",
    summary: "A private, easygoing base for work trips and weekends.",
    description:
      "A separate two-bedroom furnished apartment designed for a comfortable arrival, a restful night and an unhurried stay. It includes a parlour and kitchen, with access to the building's shared guest amenities.",
    practicalDetails: {
      availability:
        "Current availability is confirmed by the team. Share your preferred dates and guest count.",
      terms:
        "Booking terms are confirmed directly with the team. Payment, cancellation, check-in and shared-amenity access terms are not published here; confirm them with the team before booking.",
      viewing:
        "Private viewings are not offered. Contact the team for current availability and the information available before booking.",
    },
    specs: ["2 bedrooms", "Furnished", "Shared amenities"],
    amenities: ["Air conditioning", "Television", "Microwave", "Kitchen", "Parlour", "Swimming pool", "Gym", "BBQ lounge"],
    images: [
      image("IMG-20261124-WA0040.jpg", "Interior of Shortlet Suite 02"),
      image("IMG-20261124-WA0042.jpg", "Bedroom detail in Suite 02"),
      image("IMG-20261124-WA0090.jpg", "Living room in Suite 02"),
      image("IMG-20261124-WA0070.jpg", "Apartment interior in Suite 02"),
      image("IMG-20261124-WA0072.jpg", "A room in Suite 02"),
      image("IMG-20261124-WA0082.jpg", "Interior detail in Suite 02"),
      image("IMG-20261124-WA0086.jpg", "Additional view of Suite 02"),
    ],
  },
  {
    slug: "shortlet-suite-03",
    title: "Shortlet Suite 03",
    category: "shortlet",
    categoryLabel: "Furnished shortlet",
    location: "Bodija, Ibadan",
    summary: "A welcoming two-bedroom apartment, ready when you are.",
    description:
      "Enjoy the ease of a furnished two-bedroom home, with a parlour for downtime and a kitchen for everyday routines. Your stay also comes with access to the shared pool, gym and barbecue lounge.",
    practicalDetails: {
      availability:
        "Current availability is confirmed by the team. Share your preferred dates and guest count.",
      terms:
        "Booking terms are confirmed directly with the team. Payment, cancellation, check-in and shared-amenity access terms are not published here; confirm them with the team before booking.",
      viewing:
        "Private viewings are not offered. Contact the team for current availability and the information available before booking.",
    },
    specs: ["2 bedrooms", "Furnished", "Shared amenities"],
    amenities: ["Air conditioning", "Television", "Microwave", "Kitchen", "Parlour", "Swimming pool", "Gym", "BBQ lounge"],
    images: [
      image("IMG-20261124-WA0090.jpg", "Interior of Shortlet Suite 03"),
      image("IMG-20261124-WA0094.jpg", "Bedroom in Suite 03"),
      image("IMG-20261124-WA0098.jpg", "Furnished room in Suite 03"),
      image("IMG-20261124-WA0102.jpg", "Apartment interior in Suite 03"),
      image("IMG-20261124-WA0108.jpg", "A room in Suite 03"),
      image("IMG-20261124-WA0115.jpg", "Interior detail in Suite 03"),
      image("IMG-20261124-WA0121.jpg", "Additional view of Suite 03"),
    ],
  },
  {
    slug: "pool-gym-bbq-lounge",
    title: "Pool, Gym & BBQ Event Lounge",
    category: "event",
    categoryLabel: "Gather & celebrate",
    location: "Downstairs · Bodija, Ibadan",
    summary: "A relaxed setting for birthdays, meetings and hangouts.",
    description:
      "Bring people together downstairs, where a swimming pool, gym and barbecue lounge make room for a different kind of gathering. Ask us about hosting a birthday, meeting or casual hangout.",
    practicalDetails: {
      availability:
        "Event slots are confirmed for your requested date and time. Share your event type and guest count.",
      terms:
        "Event packages, cancellation and access rules are not published here; confirm them with the team before booking. Maximum capacity is up to 200 guests.",
      viewing:
        "Private walkthroughs are not offered. Contact the team to confirm event suitability and available facility information.",
    },
    specs: ["Pool & gym", "BBQ lounge", "Up to 200 guests"],
    amenities: ["Swimming pool", "Gym", "BBQ spot", "Event enquiries", "Guest access"],
    images: [
      image("IMG-20261124-WA0066.jpg", "Swimming pool in the shared amenity area"),
      image("IMG-20261124-WA0155.jpg", "Gym equipment in the shared amenity area"),
      image("IMG-20261124-WA0158.jpg", "Additional view of the shared gym"),
    ],
  },
  {
    slug: "family-residence",
    title: "3-Bedroom Family Residence",
    category: "annual",
    categoryLabel: "Annual rent",
    location: "Behind the shortlet building",
    summary: "A little more room for family life to take shape.",
    description:
      "A three-bedroom family flat tucked behind the shortlet building, offering a practical home for a longer stay. Contact us for current availability, annual rental details and the property information available before applying.",
    practicalDetails: {
      availability: "Current availability is confirmed on inquiry.",
      terms:
        "Annual rent, payment, duration and tenancy terms are not published here. Ask the team to confirm any upfront requirements and tenancy-ending terms.",
      viewing:
        "Private viewings are not offered. Contact the team for current availability and the information available before applying.",
    },
    specs: ["3 bedrooms", "Family flat", "Annual rental"],
    amenities: ["Three bedrooms", "Living area", "Kitchen", "Residential setting"],
    images: [
      image("IMG-20261124-WA0022.jpg", "Living area in a ZephyrPlace residence"),
      image("IMG-20261124-WA0026.jpg", "Bedroom in a ZephyrPlace residence"),
      image("IMG-20261124-WA0030.jpg", "Interior view of the family residence"),
      image("IMG-20261124-WA0036.jpg", "Room in the family residence"),
      image("IMG-20261124-WA0040.jpg", "Residential interior"),
      image("IMG-20261124-WA0042.jpg", "Additional view of the family residence"),
    ],
  },
  {
    slug: "bodija-warehouse-building",
    title: "Bodija 3-Storey Building & Warehouse",
    category: "sale",
    categoryLabel: "Commercial / for sale",
    location: "Bodija, Ibadan",
    summary: "A versatile commercial address with a downstairs warehouse.",
    description:
      "Explore a three-storey commercial building with a warehouse downstairs and adaptable space for business. Get in touch for current availability, specifications and lease or acquisition terms.",
    practicalDetails: {
      availability: "Current availability is confirmed on inquiry.",
      terms:
        "Property specifications and lease or acquisition terms are not published here. Tell the team which option you are considering and confirm payment and transaction terms directly.",
      viewing:
        "Private viewings are not offered. Contact the team for current availability and the information available before proceeding.",
    },
    specs: ["3 storeys", "Downstairs warehouse", "Sale / commercial"],
    amenities: ["Three-storey building", "Downstairs warehouse", "Commercial space"],
    images: [
      image("IMG_20261124_124820584_HDR.jpg", "Exterior of a commercial building"),
      image("IMG_20261124_124933481_HDR.jpg", "Commercial property exterior"),
      image("IMG-20261124-WA0244.jpg", "A multi-storey building exterior"),
      image("IMG-20261124-WA0245.jpg", "Commercial building and compound"),
      image("IMG-20261124-WA0246.jpg", "Exterior of a property for commercial use"),
      image("IMG-20261124-WA0247.jpg", "Building frontage in Bodija"),
      image("IMG-20261124-WA0248.jpg", "Additional property exterior"),
    ],
  },
];

export const categoryLabels: Record<PropertyCategory | "all", string> = {
  all: "All spaces",
  shortlet: "Shortlets",
  event: "Event & pool",
  annual: "Annual rent",
  sale: "For sale / commercial",
};

export const findProperty = (slug: string) =>
  properties.find((property) => property.slug === slug);
