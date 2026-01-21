import type { Metadata } from "next";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '../lib/i18n';
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const titles = {
    en: 'Laptop Bag Manufacturer | Computer Bag Factory - Wholesale & OEM/ODM',
    zh: '电脑包制造商 | 电脑包工厂 - 批发与OEM/ODM定制'
  };

  const descriptions = {
    en: 'Professional laptop bag manufacturer providing high-quality computer bags for wholesale and export. Custom designs with OEM/ODM services available.',
    zh: '专业电脑包制造商，提供高品质电脑包批发出口。支持OEM/ODM定制服务，工厂直销价格优惠。'
  };

  return {
    title: titles[locale as 'en' | 'zh'] || titles.en,
    description: descriptions[locale as 'en' | 'zh'] || descriptions.en,
    keywords: locale === 'en'
      ? 'laptop bag manufacturer, computer bag factory, laptop backpack, wholesale laptop bags, OEM laptop bags, custom laptop bags'
      : '电脑包制造商, 电脑包工厂, 电脑背包批发, OEM电脑包, 定制电脑包, 笔记本包厂家',
    openGraph: {
      title: titles[locale as 'en' | 'zh'] || titles.en,
      description: descriptions[locale as 'en' | 'zh'] || descriptions.en,
      type: 'website',
      locale: locale,
    },
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Validate locale
  if (!locales.includes(locale as any)) {
    notFound();
  }

  // Providing all messages to the client side
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="font-sans antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
