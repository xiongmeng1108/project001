export type ProductCategory = 'backpack' | 'sleeve' | 'messenger' | 'briefcase';

export interface Product {
  id: string;
  slug: string;
  name: {
    en: string;
    zh: string;
  };
  category: ProductCategory;
  images: string[];
  description: {
    en: string;
    zh: string;
  };
  features: {
    en: string[];
    zh: string[];
  };
  specifications: {
    material: {
      en: string;
      zh: string;
    };
    size: {
      en: string;
      zh: string;
    };
    colors: {
      en: string[];
      zh: string[];
    };
    moq: number;
  };
}
