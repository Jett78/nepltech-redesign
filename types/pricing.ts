export interface Feature {
  id?: string;
  title: string;
  description?: string | null;
  pricingPlanId?: string;
}

export interface Pricing {
  id?: string;
  name: string;
  order?: string;
  serviceCategory: string;
  description: string;
  price: number;
  createdAt?: string;
  updatedAt?: string;
  isActive?: boolean;
  features: Feature[];
}
