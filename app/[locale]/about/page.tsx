import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEn = locale === 'en';

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <div className="bg-gray-50 py-12">
          <div className="container">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {isEn ? 'About Us' : '关于我们'}
            </h1>
            <p className="text-gray-600">
              {isEn
                ? 'Your trusted laptop bag manufacturing partner since 2010'
                : '您值得信赖的电脑包制造合作伙伴，始于2010年'}
            </p>
          </div>
        </div>

        {/* Story */}
        <div className="container py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {isEn ? 'Our Story' : '我们的故事'}
            </h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-600 leading-relaxed mb-6">
                {isEn
                  ? 'Founded in 2010, our laptop bag factory has been dedicated to providing high-quality computer bags for businesses worldwide. With over a decade of experience in the industry, we have established ourselves as a reliable manufacturer known for exceptional craftsmanship and competitive pricing.'
                  : '我们成立于2010年，致力于为全球企业提供高品质的电脑包。凭借十多年的行业经验，我们已成为以卓越工艺和竞争力价格著称的可靠制造商。'}
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                {isEn
                  ? 'Our 15,000 square meter facility is equipped with advanced production equipment and staffed by a team of 200 skilled workers. We specialize in OEM/ODM services, working closely with clients to create custom designs that meet their specific requirements.'
                  : '我们拥有15000平方米的厂房，配备先进的生产设备和200名技术工人。我们专注于OEM/ODM服务，与客户密切合作，创建满足其特定要求的定制设计。'}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {isEn
                  ? 'We export our products to over 50 countries across North America, Europe, Asia, and Australia. Our commitment to quality, on-time delivery, and customer satisfaction has earned us long-term partnerships with clients ranging from small businesses to Fortune 500 companies.'
                  : '我们的产品出口到全球50多个国家，包括北美、欧洲、亚洲和澳大利亚。我们对质量、准时交付和客户满意度的承诺，使我们与从小型企业到财富500强公司的客户建立了长期合作关系。'}
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-primary-600 py-16">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">15+</div>
                <div className="text-primary-100">
                  {isEn ? 'Years Experience' : '年经验'}
                </div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">2M+</div>
                <div className="text-primary-100">
                  {isEn ? 'Products Sold' : '产品销售'}
                </div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">50+</div>
                <div className="text-primary-100">
                  {isEn ? 'Countries Served' : '服务国家'}
                </div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">200+</div>
                <div className="text-primary-100">
                  {isEn ? 'Skilled Workers' : '技术工人'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="container py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {isEn ? 'Why Choose Us' : '选择我们的理由'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {isEn
                ? 'We are committed to providing the best products and services to our customers'
                : '我们致力于为客户提供最优质的产品和服务'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                ),
                title: isEn ? 'Quality Assurance' : '质量保证',
                desc: isEn
                  ? 'ISO 9001 certified quality management system'
                  : 'ISO 9001质量管理体系认证'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: isEn ? 'Factory Direct Price' : '工厂直销价格',
                desc: isEn
                  ? 'No middlemen, best factory prices'
                  : '无中间商，最优工厂价格'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                  </svg>
                ),
                title: isEn ? 'Custom Design' : '定制设计',
                desc: isEn
                  ? 'OEM/ODM services, bring your ideas to life'
                  : 'OEM/ODM服务，将您的想法变为现实'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: isEn ? 'Fast Delivery' : '快速交付',
                desc: isEn
                  ? 'Efficient production and worldwide shipping'
                  : '高效生产和全球发货'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ),
                title: isEn ? '24/7 Support' : '全天候支持',
                desc: isEn
                  ? 'Dedicated customer service team'
                  : '专业的客户服务团队'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: isEn ? 'Global Export' : '全球出口',
                desc: isEn
                  ? 'Products shipped to over 50 countries'
                  : '产品出口到50多个国家'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gray-50 py-16">
          <div className="container text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {isEn ? 'Ready to Get Started?' : '准备开始了吗？'}
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              {isEn
                ? 'Contact us today for a quote or to discuss your custom requirements'
                : '今天就联系我们获取报价或讨论您的定制需求'}
            </p>
            <a
              href={`/${locale}/contact`}
              className="inline-block btn-primary"
            >
              {isEn ? 'Contact Us' : '联系我们'}
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
