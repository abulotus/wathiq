import type { Metadata } from 'next';
import { localizedMetadata } from '@/lib/seo';
import { Language } from '@/lib/translations';
import ArticlePage from './content';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = (localeParam === 'ar' ? 'ar' : 'en') as Language;
  return localizedMetadata({
    locale,
    path: '/blog/trust-without-borders',
    title: locale === 'ar' ? 'ثقة بلا حدود' : 'Trust Without Borders',
    description: locale === 'ar' ? 'ربط سوريا بالاقتصاد الرقمي العالمي عبر الهوية الرقمية.' : 'Connecting Syria to the global digital economy through digital identity.',
  });
}

export default function Page() {
  return <ArticlePage />;
}
