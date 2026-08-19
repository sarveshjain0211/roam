export type StopCategory = "temple" | "food" | "market" | "walk" | "nature" | "culture";

export interface ItineraryStop {
  time: string;
  period: "Morning" | "Lunch" | "Afternoon" | "Evening";
  title: string;
  location: string;
  category: StopCategory;
  duration: string;
  description: string;
  /** position on the stylized map, in percent (0-100) */
  map: { x: number; y: number };
}

export interface ItineraryDay {
  id: string;
  label: string;
  title: string;
  summary: string;
  walkingDistance: string;
  walkingTime: string;
  pace: "Easy" | "Moderate" | "Full";
  stops: ItineraryStop[];
}

export const kyotoItinerary: ItineraryDay[] = [
  {
    id: "day-1",
    label: "Day 01",
    title: "Old Kyoto",
    summary: "Vermilion gates, temple stairways, and a slow walk through Gion as the lanterns come on.",
    walkingDistance: "6.4 km",
    walkingTime: "≈ 2h 10m on foot",
    pace: "Full",
    stops: [
      {
        time: "07:30",
        period: "Morning",
        title: "Fushimi Inari Taisha",
        location: "Fushimi Ward",
        category: "temple",
        duration: "2h",
        description: "Arrive early to walk the vermilion torii gates before the crowds. The upper trail loops through quiet forest.",
        map: { x: 74, y: 78 },
      },
      {
        time: "12:30",
        period: "Lunch",
        title: "Nishiki Market",
        location: "Nakagyo Ward",
        category: "market",
        duration: "1h 15m",
        description: "Kyoto's kitchen — pick up skewered mochi, fresh tofu, and pickles as you weave through the covered stalls.",
        map: { x: 42, y: 46 },
      },
      {
        time: "15:00",
        period: "Afternoon",
        title: "Kiyomizu-dera",
        location: "Higashiyama Ward",
        category: "temple",
        duration: "1h 45m",
        description: "A wooden temple stage with sweeping city views, reached through the sloped lanes of Higashiyama.",
        map: { x: 66, y: 58 },
      },
      {
        time: "18:30",
        period: "Evening",
        title: "Gion Walk",
        location: "Gion District",
        category: "walk",
        duration: "1h",
        description: "Wander Hanamikoji's stone streets as lanterns light up the machiya facades along the Shirakawa canal.",
        map: { x: 58, y: 50 },
      },
    ],
  },
  {
    id: "day-2",
    label: "Day 02",
    title: "Markets & Modern Kyoto",
    summary: "Trade temples for tea rooms, design shops, and Kyoto's craft-forward side of the city.",
    walkingDistance: "4.8 km",
    walkingTime: "≈ 1h 40m on foot",
    pace: "Moderate",
    stops: [
      {
        time: "09:00",
        period: "Morning",
        title: "Kyoto International Manga Museum",
        location: "Nakagyo Ward",
        category: "culture",
        duration: "1h 30m",
        description: "A converted schoolhouse holding 300,000 volumes — a quiet, unexpected start to the day.",
        map: { x: 44, y: 40 },
      },
      {
        time: "12:00",
        period: "Lunch",
        title: "Teramachi Arcade",
        location: "Nakagyo Ward",
        category: "food",
        duration: "1h",
        description: "A covered shopping street with generations-old confectioners next to specialty coffee counters.",
        map: { x: 46, y: 44 },
      },
      {
        time: "14:00",
        period: "Afternoon",
        title: "Kyoto Craft Studios, Pontocho",
        location: "Pontocho Alley",
        category: "culture",
        duration: "2h",
        description: "Ceramics, textiles, and lacquerware workshops tucked along a narrow alley beside the Kamo River.",
        map: { x: 52, y: 48 },
      },
      {
        time: "19:00",
        period: "Evening",
        title: "Kamo Riverside",
        location: "Kamogawa",
        category: "walk",
        duration: "45m",
        description: "Locals gather along the river at dusk — a good place to sit, eat, and watch the city slow down.",
        map: { x: 50, y: 44 },
      },
    ],
  },
  {
    id: "day-3",
    label: "Day 03",
    title: "Arashiyama",
    summary: "A half-day out west for bamboo groves, a river crossing, and a quieter pace.",
    walkingDistance: "5.1 km",
    walkingTime: "≈ 1h 50m on foot",
    pace: "Moderate",
    stops: [
      {
        time: "08:00",
        period: "Morning",
        title: "Arashiyama Bamboo Grove",
        location: "Arashiyama",
        category: "nature",
        duration: "45m",
        description: "Light filters green through the stalks — arrive at opening for the grove nearly to yourself.",
        map: { x: 18, y: 36 },
      },
      {
        time: "09:30",
        period: "Morning",
        title: "Tenryu-ji Temple Garden",
        location: "Arashiyama",
        category: "temple",
        duration: "1h",
        description: "A UNESCO-listed Zen garden built around a central pond, framed by the Arashiyama hills.",
        map: { x: 16, y: 40 },
      },
      {
        time: "12:30",
        period: "Lunch",
        title: "Riverside Yudofu",
        location: "Togetsukyo Bridge",
        category: "food",
        duration: "1h 15m",
        description: "Simmered tofu hot pot at a riverside table, with a view of the wooden Togetsukyo Bridge.",
        map: { x: 20, y: 46 },
      },
      {
        time: "15:30",
        period: "Afternoon",
        title: "Sagano Scenic Railway",
        location: "Arashiyama",
        category: "walk",
        duration: "45m",
        description: "A slow trundle along the Hozugawa River gorge in open-air carriages — a good place to sit still.",
        map: { x: 14, y: 32 },
      },
    ],
  },
  {
    id: "day-4",
    label: "Day 04",
    title: "Slow Kyoto",
    summary: "A deliberately light final day — one path, one temple, and room to change your mind.",
    walkingDistance: "3.2 km",
    walkingTime: "≈ 1h on foot",
    pace: "Easy",
    stops: [
      {
        time: "09:30",
        period: "Morning",
        title: "Philosopher's Path",
        location: "Sakyo Ward",
        category: "walk",
        duration: "1h",
        description: "A canal-side path beneath cherry trees connecting a string of small temples — walk it at your own pace.",
        map: { x: 70, y: 30 },
      },
      {
        time: "11:00",
        period: "Morning",
        title: "Ginkaku-ji, the Silver Pavilion",
        location: "Sakyo Ward",
        category: "temple",
        duration: "1h",
        description: "Raked gravel gardens and moss-covered grounds — quieter and more restrained than its golden counterpart.",
        map: { x: 72, y: 26 },
      },
      {
        time: "13:00",
        period: "Lunch",
        title: "Neighborhood Kissaten",
        location: "Sakyo Ward",
        category: "food",
        duration: "1h",
        description: "An old-school coffee house with siphon-brewed coffee and thick pressed sandwiches — no plan needed after this.",
        map: { x: 68, y: 32 },
      },
      {
        time: "15:00",
        period: "Afternoon",
        title: "Open Afternoon",
        location: "Your choice",
        category: "culture",
        duration: "Open",
        description: "Left intentionally unplanned. Revisit a favorite street, nap, or follow whatever caught your eye earlier.",
        map: { x: 50, y: 50 },
      },
    ],
  },
];
