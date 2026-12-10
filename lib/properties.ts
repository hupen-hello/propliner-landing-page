import { cacheLife } from "next/cache";
import { SITE } from "./site";

export type ListingImage = {
  src: string;
  alt: string;
};

export type FactIcon =
  | "area"
  | "furnish"
  | "cert"
  | "floors"
  | "plate"
  | "parking"
  | "metro"
  | "tenants"
  | "address"
  | "meeting"
  | "conference"
  | "cabin"
  | "workstations"
  | "washroom"
  | "reception"
  | "maintenance";

export type ListingFact = {
  label: string;
  icon: FactIcon;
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
  facts: ListingFact[];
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
  amenities?: string[];
};

const AMENITY_OPTIONS: { test: RegExp; label: string; icon: FactIcon }[] = [
  { test: /meeting\s*room/i, label: "Meeting Rooms", icon: "meeting" },
  { test: /conference/i, label: "Conference", icon: "conference" },
  { test: /\bcabin\b/i, label: "Cabin", icon: "cabin" },
  { test: /workstation/i, label: "Workstations", icon: "workstations" },
  { test: /washroom|rest\s*room/i, label: "Washroom", icon: "washroom" },
  { test: /reception|waiting|lounge/i, label: "Reception with waiting area", icon: "reception" },
  { test: /maintenance/i, label: "Maintenance", icon: "maintenance" },
];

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

function factsOf(property: RawProperty, amenities: Map<string, string>) {
  const glance = property.atGlance || {};
  const tenants = property.tenants?.trim();
  const names = (property.amenities || [])
    .map((id) => amenities.get(id) || "")
    .filter(Boolean);
  const facts: (ListingFact | null)[] = [
    property.size?.trim() ? { label: property.size.trim(), icon: "area" } : null,
    furnishLabel(property.furnishing)
      ? { label: furnishLabel(property.furnishing), icon: "furnish" }
      : null,
    property.certification?.trim() || property.propertyType?.title
      ? {
          label: property.certification?.trim() || property.propertyType?.title || "",
          icon: "cert",
        }
      : null,
    glance.floors ? { label: `Floors: ${glance.floors}`, icon: "floors" } : null,
    glance.typicalFloorPlate
      ? { label: `Floor plate: ${glance.typicalFloorPlate}`, icon: "plate" }
      : null,
    glance.parkingRatio ? { label: `Parking: ${glance.parkingRatio}`, icon: "parking" } : null,
    glance.nearestMetro ? { label: `Near Metro: ${glance.nearestMetro}`, icon: "metro" } : null,
    ...AMENITY_OPTIONS.filter((option) => names.some((name) => option.test.test(name))).map(
      (option) => ({ label: option.label, icon: option.icon }),
    ),
    tenants ? { label: `Tenants: ${tenants}`, icon: "tenants" } : null,
    property.address?.trim()
      ? { label: `Address: ${property.address.trim()}`, icon: "address" }
      : null,
  ];
  return facts.filter((fact): fact is ListingFact => Boolean(fact));
}

function imageUrl(src?: string) {
  if (!src) return "";
  if (src.startsWith("https://")) return src;
  if (src.startsWith("//")) return `https:${src}`;
  if (src.startsWith("/")) return `${SITE}${src}`;
  return "";
}

function imagesOf(property: RawProperty): ListingImage[] {
  const images: ListingImage[] = [];
  const push = (raw?: string, alt?: string) => {
    const src = imageUrl(raw);
    if (!src) return;
    if (images.some((image) => image.src === src)) return;
    images.push({ src, alt: alt || property.name || "Office space" });
  };
  push(property.image, property.alt);
  for (const shot of property.galleryImages || []) {
    push(shot.image, shot.alt);
  }
  return images.slice(0, 4);
}

function toListing(property: RawProperty, amenities: Map<string, string>): Listing | null {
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
    facts: factsOf(property, amenities),
    href: `${SITE}/${property.slug}`,
  };
}

async function loadAmenities() {
  const map = new Map<string, string>();
  try {
    const response = await fetch(`${SITE}/api/amenities`);
    if (!response.ok) return map;
    const payload = (await response.json()) as {
      data?: { _id?: string; name?: string; status?: string }[];
    };
    for (const item of payload.data || []) {
      if (!item._id || !item.name || item.status === "Inactive") continue;
      map.set(item._id, item.name);
    }
  } catch {
    return map;
  }
  return map;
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
    const [response, amenities] = await Promise.all([
      fetch(`${SITE}/api/properties`),
      loadAmenities(),
    ]);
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
      .map((property) => toListing(property, amenities))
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
