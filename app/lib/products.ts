import { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: '1',
    slug: 'professional-laptop-backpack',
    name: {
      en: 'Professional Laptop Backpack 15.6"',
      zh: '专业电脑背包 15.6寸'
    },
    category: 'backpack',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1629226549597-d7f0d5bfae0a?w=800&h=600&fit=crop'
    ],
    description: {
      en: 'A premium laptop backpack designed for professionals. Features water-resistant material, padded laptop compartment, multiple organizer pockets, and ergonomic shoulder straps for all-day comfort.',
      zh: '专为专业人士打造的高端电脑背包。采用防水材料，配备加厚电脑隔层、多个人物收纳袋和符合人体工学的肩带，全天候舒适佩戴。'
    },
    features: {
      en: [
        'Water-resistant polyester material',
        'Padded 15.6" laptop compartment',
        'Multiple organizer pockets',
        'Ergonomic shoulder straps',
        'Trolley sleeve for travel',
        'USB charging port'
      ],
      zh: [
        '防水聚酯纤维材料',
        '15.6寸加厚电脑隔层',
        '多个物品收纳袋',
        '人体工学肩带',
        '拉杆箱固定带',
        'USB充电接口'
      ]
    },
    specifications: {
      material: { en: '600D Polyester', zh: '600D聚酯纤维' },
      size: { en: '45 x 30 x 15 cm', zh: '45 x 30 x 15 厘米' },
      colors: { en: ['Black', 'Gray', 'Navy'], zh: ['黑色', '灰色', '藏青'] },
      moq: 500
    }
  },
  {
    id: '2',
    slug: 'slim-laptop-sleeve',
    name: {
      en: 'Slim Laptop Sleeve 13-14"',
      zh: '超薄电脑内胆包 13-14寸'
    },
    category: 'sleeve',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1588872657578-a3d891950475?w=800&h=600&fit=crop'
    ],
    description: {
      en: 'Ultra-slim laptop sleeve with premium felt protection. Lightweight design with soft inner lining to prevent scratches. Perfect for carrying alone or inside another bag.',
      zh: '超薄电脑内胆包，采用优质毛毡保护材料。轻量化设计，内衬柔软防止划痕。可单独携带或放入其他包内使用。'
    },
    features: {
      en: [
        'Premium felt material',
        'Soft inner lining',
        'Ultra-slim design',
        'YKK zipper closure',
        'Fits 13-14 inch laptops'
      ],
      zh: [
        '优质毛毡材料',
        '柔软内衬',
        '超薄设计',
        'YKK拉链封口',
        '适用于13-14寸笔记本电脑'
      ]
    },
    specifications: {
      material: { en: 'Premium Felt', zh: '优质毛毡' },
      size: { en: '35 x 25 x 2 cm', zh: '35 x 25 x 2 厘米' },
      colors: { en: ['Gray', 'Brown', 'Black'], zh: ['灰色', '棕色', '黑色'] },
      moq: 1000
    }
  },
  {
    id: '3',
    slug: 'leather-messenger-bag',
    name: {
      en: 'Genuine Leather Messenger Bag',
      zh: '真皮电脑单肩包'
    },
    category: 'messenger',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&h=600&fit=crop'
    ],
    description: {
      en: 'Handcrafted genuine leather messenger bag. Combines classic style with modern functionality. Features dedicated laptop compartment, multiple pockets, and adjustable shoulder strap.',
      zh: '手工制作的真皮单肩包，将经典风格与现代功能完美结合。配备专用电脑隔层、多个口袋和可调节肩带。'
    },
    features: {
      en: [
        'Genuine cowhide leather',
        'Fits up to 15" laptop',
        'Multiple interior pockets',
        'Adjustable shoulder strap',
        'Magnetic snap closures',
        'Aged brass hardware'
      ],
      zh: [
        '真皮牛皮材质',
        '可容纳15寸笔记本电脑',
        '多个内袋',
        '可调节肩带',
        '磁吸扣封口',
        '古铜色五金件'
      ]
    },
    specifications: {
      material: { en: 'Genuine Cowhide Leather', zh: '真皮牛皮' },
      size: { en: '40 x 28 x 10 cm', zh: '40 x 28 x 10 厘米' },
      colors: { en: ['Brown', 'Black', 'Tan'], zh: ['棕色', '黑色', '棕褐色'] },
      moq: 300
    }
  },
  {
    id: '4',
    slug: 'business-briefcase',
    name: {
      en: 'Executive Business Briefcase',
      zh: '商务公文包'
    },
    category: 'briefcase',
    images: [
      'https://images.unsplash.com/photo-1627162817292-a1c51de4ef6f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1572195835007-0849d61420d0?w=800&h=600&fit=crop'
    ],
    description: {
      en: 'Premium business briefcase for the modern executive. Features leather handles, combination locks, document organizer, and padded laptop compartment. Professional and sophisticated.',
      zh: '为现代商务人士打造的高端公文包。配备真皮手柄、密码锁、文件整理器和加厚电脑隔层。专业而精致。'
    },
    features: {
      en: [
        'Premium leather construction',
        'Dual leather handles',
        'Combination locks',
        'Document organizer',
        'Removable shoulder strap',
        'Fits 15.6" laptop'
      ],
      zh: [
        '优质皮革结构',
        '双真皮手柄',
        '密码锁',
        '文件整理器',
        '可拆卸肩带',
        '可容纳15.6寸电脑'
      ]
    },
    specifications: {
      material: { en: 'Premium Leather + Nylon', zh: '优质皮革+尼龙' },
      size: { en: '42 x 30 x 12 cm', zh: '42 x 30 x 12 厘米' },
      colors: { en: ['Black', 'Brown'], zh: ['黑色', '棕色'] },
      moq: 200
    }
  },
  {
    id: '5',
    slug: 'travel-laptop-backpack',
    name: {
      en: 'Travel Laptop Backpack with TSA Friendly',
      zh: 'TSA友好旅行电脑背包'
    },
    category: 'backpack',
    images: [
      'https://images.unsplash.com/photo-1629226549597-d7f0d5bfae0a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop'
    ],
    description: {
      en: 'Travel-friendly laptop backpack with TSA-approved design. The main compartment opens flat for airport security, making travel hassle-free. Anti-theft pocket and USB port included.',
      zh: '适合旅行使用的电脑背包，采用TSA认证设计。主隔层可平铺打开方便机场安检，让旅行更加轻松。包含防盗口袋和USB接口。'
    },
    features: {
      en: [
        'TSA-friendly flat opening',
        'Anti-theft back pocket',
        'USB charging port',
        'Water-resistant material',
        'Fits up to 17" laptop',
        'Luggage strap attachment'
      ],
      zh: [
        'TSA友好平铺设计',
        '防盗后袋',
        'USB充电接口',
        '防水材料',
        '可容纳17寸电脑',
        '行李箱固定带'
      ]
    },
    specifications: {
      material: { en: '900D Polyester', zh: '900D聚酯纤维' },
      size: { en: '50 x 32 x 20 cm', zh: '50 x 32 x 20 厘米' },
      colors: { en: ['Black', 'Gray'], zh: ['黑色', '灰色'] },
      moq: 500
    }
  },
  {
    id: '6',
    slug: 'minimalist-sleeve',
    name: {
      en: 'Minimalist Laptop Sleeve',
      zh: '极简电脑内胆包'
    },
    category: 'sleeve',
    images: [
      'https://images.unsplash.com/photo-1588872657578-a3d891950475?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop'
    ],
    description: {
      en: 'Clean and minimalist laptop sleeve for modern professionals. Made with premium materials and precision stitching. Available in multiple sizes.',
      zh: '为现代专业人士打造的简洁极简电脑内胆包。采用优质材料制作，精密缝线。提供多种尺寸。'
    },
    features: {
      en: [
        'Minimalist design',
        'Premium synthetic leather',
        'Soft microfiber lining',
        'YKK zipper',
        'Multiple sizes available'
      ],
      zh: [
        '极简设计',
        '优质合成革',
        '柔软超细纤维内衬',
        'YKK拉链',
        '多种尺寸可选'
      ]
    },
    specifications: {
      material: { en: 'Synthetic Leather', zh: '合成革' },
      size: { en: '33 x 23 x 2 cm', zh: '33 x 23 x 2 厘米' },
      colors: { en: ['Black', 'Navy', 'Burgundy'], zh: ['黑色', '藏青', '酒红'] },
      moq: 1000
    }
  }
];

export function getProductsByCategory(category?: string): Product[] {
  if (!category) return products;
  return products.filter(p => p.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export const categories = [
  { key: 'backpack', name: { en: 'Laptop Backpacks', zh: '电脑背包' } },
  { key: 'sleeve', name: { en: 'Laptop Sleeves', zh: '电脑内胆包' } },
  { key: 'messenger', name: { en: 'Messenger Bags', zh: '电脑单肩包' } },
  { key: 'briefcase', name: { en: 'Briefcases', zh: '公文包' } }
];
