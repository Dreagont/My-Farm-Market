// Master §§6.3–4. Size bounds in foundation are inclusive for a 100 g carrot.
export const weights: Record<string, number> = {
  carrot: 100,
  potato: 200,
  tomato: 150,
  corn: 300,
  strawberry: 30,
  wheat: 20,
  watermelon: 3000,
  pumpkin: 5000,
  apple: 200,
  pineapple: 1500,
  grape: 50,
  mango: 400,
  dragon_fruit: 500,
  star_fruit: 150,
  moon_melon: 10000,
  sunflower_king: 500,
  galaxy_fruit: 1000,
};
export const mutations = {
  none: 1,
  golden: 3,
  frozen: 2,
  crystal: 5,
  rainbow: 8,
  magma: 10,
  toxic: 12,
  angelic: 20,
  celestial: 35,
  galaxy: 60,
};
export type Mutation = keyof typeof mutations;
export const profiles = {
  clear: {},
  rain: { crystal: 50 },
  snow: { frozen: 200 },
  thunder: { crystal: 150, toxic: 100 },
  rainbow: { rainbow: 300 },
  meteor: { magma: 250 },
  aurora: { frozen: 100, celestial: 200 },
  festival: { angelic: 300 },
  galaxy_storm: { celestial: 100, galaxy: 200 },
};
export type Profile = keyof typeof profiles;
