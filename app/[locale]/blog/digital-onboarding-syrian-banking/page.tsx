import type { Metadata } from 'next';
import { localizedMetadata } from '@/lib/seo';
import { Language } from '@/lib/translations';
import ArticlePage from './content';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = (localeParam === 'ar' ? 'ar' : 'en') as Language;
  return localizedMetadata({
    locale,
    path: '/blog/digital-onboarding-syrian-banking',
    title: 'From Paperwork to Digital Onboarding',
    description: 'How digital onboarding can support the modernisation of Syrian banking.',
  });
}

export default function Page() {
  return <ArticlePage />;
}
