export interface SubService {
  name: string;
  description?: string;
}

export interface ServiceItem {
  id?: string;
  title: string;
  description?: string;
  coverImage?: string;
  subServices?: SubService[];
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}
