export type CurrencyCode = string;

export type Money = {
  amount: number;
  currency: CurrencyCode;
};

export type DateRange = {
  startsAt: Date;
  endsAt?: Date;
};

export type Dimension = {
  value: number;
  unit: "mm" | "cm" | "m" | "in";
};

export type Area = {
  value: number;
  unit: "m2" | "cm2" | "ft2";
};

export type Percentage = {
  value: number;
};

export type Address = {
  line1: string;
  line2?: string;
  city: string;
  region?: string;
  country: string;
  postalCode?: string;
};
