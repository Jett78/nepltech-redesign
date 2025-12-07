export interface CountValue {
  inbox: number;
  portfolio: number;
  brand: number;
  career: number;
}

export interface Analytics {
  country: string;
  _count: {
    country: number;
  };
}