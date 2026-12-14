export type Reward = {
  activity: "Chess";
  coins: number;
  unit: string;
};

export const rewards: readonly Reward[] = [
  { activity: "Chess", coins: 8, unit: "per game" },
];
