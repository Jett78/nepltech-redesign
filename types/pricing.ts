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
  longDescription?: string | null;
  idealFor?: string | null;
  price: number;
  discountedPrice?: number | null;
  idealFor?: string | null;
  longDescription?: string | null;
  delivery?: string | null;
  revision?: string | null;
  support?: string | null;
  createdAt?: string;
  updatedAt?: string;
  isActive?: boolean;
  features: Feature[];
}
