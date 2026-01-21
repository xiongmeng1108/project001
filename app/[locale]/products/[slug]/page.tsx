import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { getProductBySlug, products } from '../../../lib/products';

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const localeTyped = locale as 'en' | 'zh';

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-gray-50 py-4">
          <div className="container">
            <nav className="text-sm text-gray-600">
              <Link href={`/${locale}`} className="hover:text-primary-600">
                {locale === 'en' ? 'Home' : '首页'}
              </Link>
              <span className="mx-2">/</span>
              <Link href={`/${locale}/products`} className="hover:text-primary-600">
                {locale === 'en' ? 'Products' : '产品'}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{product.name[localeTyped]}</span>
            </nav>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div>
              <div className="aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden mb-4">
                <img
                  src={product.images[0]}
                  alt={product.name[localeTyped]}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {product.images.map((image, index) => (
                    <div
                      key={index}
                      className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary-600"
                    >
                      <img
                        src={image}
                        alt={`${product.name[localeTyped]} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <span className="text-primary-600 font-medium">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
                {product.name[localeTyped]}
              </h1>

              <p className="text-gray-600 text-lg mb-8">
                {product.description[localeTyped]}
              </p>

              {/* Features */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  {locale === 'en' ? 'Features' : '产品特点'}
                </h2>
                <ul className="space-y-2">
                  {product.features[localeTyped].map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specifications */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  {locale === 'en' ? 'Specifications' : '规格参数'}
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-500 text-sm">
                      {locale === 'en' ? 'Material' : '材质'}
                    </span>
                    <p className="text-gray-900 font-medium">
                      {product.specifications.material[localeTyped]}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">
                      {locale === 'en' ? 'Size' : '尺寸'}
                    </span>
                    <p className="text-gray-900 font-medium">
                      {product.specifications.size[localeTyped]}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">
                      {locale === 'en' ? 'Colors' : '颜色'}
                    </span>
                    <p className="text-gray-900 font-medium">
                      {product.specifications.colors[localeTyped].join(', ')}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">
                      {locale === 'en' ? 'MOQ' : '起订量'}
                    </span>
                    <p className="text-gray-900 font-medium">
                      {product.specifications.moq} {locale === 'en' ? 'pcs' : '件'}
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <Link
                href={`/${locale}/contact?product=${encodeURIComponent(product.name[localeTyped])}`}
                className="inline-block w-full text-center btn-primary"
              >
                {locale === 'en' ? 'Inquire Now' : '立即询盘'}
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
