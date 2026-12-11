export type GarageLocationProps = {
  variant?: "default" | "contact";
  contact?: {
    phone: { label: string; href: string };
    email: string;
    openingHoursText: string;
    callLabel: string;
  };
  eyebrow: string;
  title: string;
  description: string;
  businessName: string;
  address: string;
  locationDetails: readonly { label: string; value: string }[];
  directionsLabel: string;
  mapsLabel: string;
  mapTitle: string;
};
