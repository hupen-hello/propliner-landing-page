import { cacheLife } from "next/cache";
import { SITE } from "./site";

export type ListingImage = {
  src: string;
  alt: string;
};

export type Listing = {
  id: string;
  name: string;
  location: string;
  typeLabel: string;
  price: string;
  priceNote: string;
  tag: string;
  images: ListingImage[];
  facts: string[];
  href: string;
};

export type LandingStats = {
  listed: number;
  noida: number;
  cities: number;
  offices: number;
};

export type LandingData = {
  listings: Listing[];
  stats: LandingStats;
  heroSlides: ListingImage[];
  areaFrom: string | null;
};

type RawProperty = {
  _id?: string;
  name?: string;
  slug?: string;
  propertyStatus?: string;
  furnishing?: string;
  size?: string;
  rent?: number;
  certification?: string;
  address?: string;
  image?: string;
  alt?: string;
  tenants?: string;
  status?: string;
  pageOrder?: number;
  propertyType?: { title?: string };
  locationFilter?: { name?: string; city?: string };
  category?: { category?: string };
  atGlance?: {
    floors?: string;
    typicalFloorPlate?: string;
    parkingRatio?: string;
    nearestMetro?: string;
  };
  inventory?: { area?: string; condition?: string }[];
  galleryImages?: { image?: string; alt?: string }[];
};

const OFFICE_TYPES = new Set(["Office Space", "IT/Corporate Parks"]);

function furnishLabel(value?: string) {
  if (value === "un-furnished") return "Unfurnished";
  if (value === "semi-furnished") return "Semi Furnished";
  if (value === "furnished") return "Furnished";
  return "";
}

function priceOf(property: RawProperty) {
  const condition =
    (property.inventory || []).map((item) => item.condition || "").find(Boolean) || "";
  const psf = condition.match(/(\d+(?:\.\d+)?)\s*(?:rs\.?)?\s*(?:psf|per\s*sq\.?\s*ft)/i);
  if (psf) {
    const note = condition.split("@")[0]?.trim() || "Per sq.ft";
    return { price: `₹ ${psf[1]}/sq.ft`, note };
  }
  if (property.rent && property.rent > 0) {
    return {
      price: `₹ ${property.rent.toLocaleString("en-IN")}`,
      note: "Monthly rent",
    };
  }
  return { price: "On Request", note: "Call for quote" };
}

function factsOf(property: RawProperty) {
  const glance = property.atGlance || {};
  const unit = (property.inventory || []).find((item) => item.area || item.condition);
  const tenants = property.tenants?.trim();
  const facts = [
    property.size?.trim(),
    furnishLabel(property.furnishing),
    property.certification?.trim() || property.propertyType?.title,
    glance.floors ? `Floors: ${glance.floors}` : "",
    glance.typicalFloorPlate ? `Floor plate: ${glance.typicalFloorPlate}` : "",
    glance.parkingRatio ? `Parking: ${glance.parkingRatio}` : "",
    glance.nearestMetro ? `Metro: ${glance.nearestMetro}` : "",
    tenants ? `Tenants: ${tenants}` : "",
    property.address?.trim() ? `Address: ${property.address.trim()}` : "",
    unit?.area ? `Unit area: ${unit.area}` : "",
    unit?.condition ? `Terms: ${unit.condition}` : "",
  ];
  return facts.filter((fact): fact is string => Boolean(fact));
}

function imagesOf(property: RawProperty): ListingImage[] {
  const images: ListingImage[] = [];
  const push = (src?: string, alt?: string) => {
    if (!src || !src.startsWith("https://")) return;
    if (images.some((image) => image.src === src)) return;
    images.push({ src, alt: alt || property.name || "Office space" });
  };
  push(property.image, property.alt);
  for (const shot of property.galleryImages || []) {
    push(shot.image, shot.alt);
  }
  return images.slice(0, 4);
}

function toListing(property: RawProperty): Listing | null {
  if (!property.name || !property.slug || !property.image) return null;
  const { price, note } = priceOf(property);
  const furnish = furnishLabel(property.furnishing);
  const type = property.propertyType?.title || "Office Space";
  const tag =
    property.propertyStatus === "for-lease"
      ? "For Lease"
      : property.propertyStatus === "for-rent"
        ? "For Rent"
        : "Available";
  return {
    id: property._id || property.slug,
    name: property.name,
    location: property.locationFilter?.name || property.category?.category || "Noida",
    typeLabel: furnish ? `${furnish} ${type}` : type,
    price,
    priceNote: note,
    tag,
    images: imagesOf(property),
    facts: factsOf(property).slice(0, 9),
    href: `${SITE}/${property.slug}`,
  };
}

function cityOf(property: RawProperty) {
  return property.locationFilter?.city || property.category?.category || "";
}

function minArea(properties: RawProperty[]) {
  let min = Number.POSITIVE_INFINITY;
  for (const property of properties) {
    const match = property.size?.replace(/,/g, "").match(/[\d.]+/);
    const value = match ? Number(match[0]) : NaN;
    if (Number.isFinite(value) && value > 200 && value < min) min = value;
  }
  if (!Number.isFinite(min)) return null;
  return Math.round(min).toLocaleString("en-IN");
}

export async function getLandingData(): Promise<LandingData> {
  "use cache";
  cacheLife("hours");

  const empty: LandingData = {
    listings: [],
    stats: { listed: 0, noida: 0, cities: 0, offices: 0 },
    heroSlides: [],
    areaFrom: null,
  };

  try {
    const response = await fetch(`${SITE}/api/properties`);
    if (!response.ok) return empty;
    const payload = (await response.json()) as { data?: RawProperty[] };
    const all = (payload.data || []).filter((property) => property.status === "Active");
    const noidaOffices = all
      .filter((property) => {
        const type = property.propertyType?.title || "";
        return cityOf(property) === "Noida" && OFFICE_TYPES.has(type);
      })
      .sort((a, b) => (a.pageOrder || 999) - (b.pageOrder || 999));

    const listings = noidaOffices
      .map(toListing)
      .filter((listing): listing is Listing => Boolean(listing))
      .slice(0, 18);

    const cities = new Set(all.map(cityOf).filter(Boolean));
    return {
      listings,
      stats: {
        listed: all.length,
        noida: all.filter((property) => cityOf(property) === "Noida").length,
        cities: cities.size,
        offices: noidaOffices.length,
      },
      heroSlides: listings.slice(0, 3).map((listing) => listing.images[0]),
      areaFrom: minArea(noidaOffices),
    };
  } catch {
    return empty;
  }
}
