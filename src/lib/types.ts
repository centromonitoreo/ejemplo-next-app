export type Theme = "light" | "dark";

export type SalePoint = {
  month: string;
  value: number;
};

export type ZoneFeatureProps = {
  name: string;
  risk: "low" | "medium" | "high";
};