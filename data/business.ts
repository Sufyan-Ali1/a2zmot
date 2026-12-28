export const businessAddressLines = [
  "A2Z MOT Testing LTD,",
  "Twyford Industrial Estate,",
  "Unit 2 Twyford Rd,",
  "Bishop's Stortford CM23 3LJ,",
  "United Kingdom",
] as const;

export const businessAddress = businessAddressLines.join(" ");
export const businessFacebookUrl = "https://www.facebook.com/a2zmottesting/";
export const businessInstagramUrl = "https://www.instagram.com/a_g_autos";
export const businessMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessAddress)}`;
export const businessDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(businessAddress)}`;
