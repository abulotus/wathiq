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
    title: locale === 'ar' ? 'من الأوراق إلى الإعداد الرقمي للمصارف السورية' : 'From Paperwork to Digital Onboarding',
    description: locale === 'ar' ? 'كيف يساهم الإعداد الرقمي في تحديث الخدمات المصرفية السورية.' : 'How digital onboarding can support the modernisation of Syrian banking.',
  });
}

export default function Page() {
  return <ArticlePage />;
}
