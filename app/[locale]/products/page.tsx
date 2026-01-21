import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { getProductsByCategory, categories } from '../../lib/products';
import type { ProductCategory } from '@/types/product';

export default async function ProductsPage({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale } = await params;
  const { category } = await searchParams;
  const selectedCategory = category as ProductCategory | undefined;
  const products = getProductsByCategory(selectedCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gray-50 py-12">
          <div className="container">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'en' ? 'Our Products' : '产品展示'}
            </h1>
            <p className="text-gray-600">
              {locale === 'en'
                ? 'Browse our collection of premium laptop bags'
                : '浏览我们的高品质电脑包系列'}
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="border-b bg-white sticky top-16 z-40">
          <div className="container py-4">
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/${locale}/products`}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  !selectedCategory
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {locale === 'en' ? 'All Products' : '全部产品'}
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.key}
                  href={`/${locale}/products?category=${cat.key}`}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === cat.key
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat.name[locale as 'en' | 'zh']}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="container py-12">
          {products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500">No products found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  locale={locale as 'en' | 'zh'}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function ProductCard({
  product,
  locale
}: {
  product: typeof import('@/app/lib/products').products[0];
  locale: 'en' | 'zh';
}) {
  const t = useTranslations('product');

  return (
    <Link href={`/${locale}/products/${product.slug}`}>
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
        <div className="aspect-[4/3] overflow-hidden bg-gray-100">
          <img
            src={product.images[0]}
            alt={product.name[locale]}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-6">
          <span className="text-sm text-primary-600 font-medium">
            {categories.find(c => c.key === product.category)?.name[locale]}
          </span>
          <h3 className="text-xl font-semibold text-gray-900 mt-2 mb-3">
            {product.name[locale]}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2 mb-4">
            {product.description[locale]}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              {t('moq')}: {product.specifications.moq}
            </span>
            <span className="text-primary-600 font-medium group-hover:underline">
              {locale === 'en' ? 'View Details' : '查看详情'} →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
