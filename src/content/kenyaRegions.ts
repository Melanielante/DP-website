// Kenya's 47 counties grouped by former province (pre-2013 administrative regions).
// Used only to shade the footprint map so neighbouring areas read as distinct regions.
// Colours are aesthetic groupings, not data values.

export type Region = { name: string; color: string; side: string };

export const regions: Region[] = [
  { name: "Rift Valley", color: "#7fb3ab", side: "#4f857e" },
  { name: "Eastern", color: "#5c9c95", side: "#376f69" },
  { name: "North Eastern", color: "#e2d8c0", side: "#b3a684" },
  { name: "Coast", color: "#a9d0c8", side: "#75a39a" },
  { name: "Central", color: "#2f7d77", side: "#16514c" },
  { name: "Nyanza", color: "#478c85", side: "#28625c" },
  { name: "Western", color: "#22696a", side: "#0f4545" },
  { name: "Nairobi", color: "#f0b48e", side: "#c47a4f" },
];

const byCounty: Record<string, string> = {
  // Coast
  Mombasa: "Coast", Kwale: "Coast", Kilifi: "Coast", "Tana River": "Coast", Lamu: "Coast", "Taita Taveta": "Coast",
  // North Eastern
  Garissa: "North Eastern", Wajir: "North Eastern", Mandera: "North Eastern",
  // Eastern
  Marsabit: "Eastern", Isiolo: "Eastern", Meru: "Eastern", "Tharaka-Nithi": "Eastern", Embu: "Eastern",
  Kitui: "Eastern", Machakos: "Eastern", Makueni: "Eastern",
  // Central
  Nyandarua: "Central", Nyeri: "Central", Kirinyaga: "Central", "Murang'a": "Central", Kiambu: "Central",
  // Rift Valley
  Turkana: "Rift Valley", "West Pokot": "Rift Valley", Samburu: "Rift Valley", "Trans Nzoia": "Rift Valley",
  "Uasin Gishu": "Rift Valley", "Elgeyo-Marakwet": "Rift Valley", Nandi: "Rift Valley", Baringo: "Rift Valley",
  Laikipia: "Rift Valley", Nakuru: "Rift Valley", Narok: "Rift Valley", Kajiado: "Rift Valley",
  Kericho: "Rift Valley", Bomet: "Rift Valley",
  // Western
  Kakamega: "Western", Vihiga: "Western", Bungoma: "Western", Busia: "Western",
  // Nyanza
  Siaya: "Nyanza", Kisumu: "Nyanza", "Homa Bay": "Nyanza", Migori: "Nyanza", Kisii: "Nyanza", Nyamira: "Nyanza",
  // Nairobi
  Nairobi: "Nairobi",
};

export function regionOf(county: string): Region {
  const name = byCounty[county];
  return regions.find((r) => r.name === name) ?? regions[0];
}

export const regionCounts = Object.values(byCounty).reduce<Record<string, number>>((acc, r) => {
  acc[r] = (acc[r] ?? 0) + 1;
  return acc;
}, {});
