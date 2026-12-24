import { Suspense } from "react";
import { properties } from "@/data/properties";
import { ListingsCatalog } from "@/components/ListingsCatalog";
import { ListingsFooter } from "@/components/ListingsFooter";

export const metadata = {
  title: "Listings | ZephyrPlace",
  description:
    "Explore furnished shortlets, family residences, lounge access, and commercial spaces at ZephyrPlace.",
};

export default function ListingsPage() {
  return (
    <>
      <Suspense fallback={null}>
        <ListingsCatalog properties={properties} />
      </Suspense>
      <ListingsFooter />
    </>
  );
}