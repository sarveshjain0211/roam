export interface Trip {
  id: string;
  city: string;
  country: string;
  dates: string;
  days: number;
  travelers: number;
  active?: boolean;
}

export const trips: Trip[] = [
  { id: "kyoto", city: "Kyoto", country: "Japan", dates: "Apr 18 – 22", days: 4, travelers: 2, active: true },
  { id: "lisbon", city: "Lisbon", country: "Portugal", dates: "Jun 03 – 08", days: 5, travelers: 2 },
  { id: "new-york", city: "New York", country: "United States", dates: "Sep 12 – 15", days: 3, travelers: 1 },
];

export interface DestinationProfile {
  city: string;
  country: string;
  bestFor: string[];
  tripLength: string;
  travelStyle: string[];
  description: string;
}

export const kyotoProfile: DestinationProfile = {
  city: "Kyoto",
  country: "Japan",
  bestFor: ["Culture", "Food", "Slow travel"],
  tripLength: "4–6 days",
  travelStyle: ["Walkable", "Curious", "Flexible"],
  description:
    "Kyoto rewards an unhurried pace — temple grounds that ask you to sit for a while, covered markets built for wandering, and neighborhoods that shift completely from one street to the next.",
};
