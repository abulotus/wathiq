import type { Metadata } from 'next';
import { localizedMetadata } from '@/lib/seo';
import { Language } from '@/lib/translations';
import ArticlePage from './content';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = (localeParam === 'ar' ? 'ar' : 'en') as Language;
  return localizedMetadata({
    locale,
    path: '/blog/building-digital-trust-syria',
    title: locale === 'ar' ? 'بناء الثقة الرقمية في سوريا' : 'Building Digital Trust in Syria',
    description: locale === 'ar' ? 'مستقبل التحقق من الهوية وبناء الثقة الرقمية في سوريا.' : 'The future of identity verification and digital trust in Syria.',
  });
}

export default function Page() {
  return <ArticlePage />;
}
