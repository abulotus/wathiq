'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import PageHero from '@/components/ui/PageHero';
import AnimatedSection from '@/components/ui/AnimatedSection';
import TechBackground from '@/components/ui/TechBackground';

const content = {
  en: {
    tag: 'Blog',
    title: 'Blog',
    subtitle: 'Insights on digital identity and building trust in Syria.',
    body: 'Explore Wathiq perspectives on identity verification, digital transformation and secure online services.',
    cta: 'Contact Our Team',
    articleTitle: 'Building Digital Trust: The Future of Identity Verification in Syria',
    articleSummary: 'Why secure, accessible identity verification will be foundational to Syria’s digital economy.',
    readMore: 'Read article',
  },
  ar: {
    tag: 'المدونة',
    title: 'المدونة',
    subtitle: 'رؤى حول الهوية الرقمية وبناء الثقة في سوريا.',
    body: 'اطّلع على رؤى واثق حول التحقق من الهوية والتحول الرقمي والخدمات الآمنة عبر الإنترنت.',
    cta: 'تواصل مع فريقنا',
    articleTitle: 'بناء الثقة الرقمية: مستقبل التحقق من الهوية في سوريا',
    articleSummary: 'لماذا سيكون التحقق الآمن والمتاح من الهوية أساسياً للاقتصاد الرقمي في سوريا.',
    readMore: 'اقرأ المقال',
  },
};

export default function BlogPage() {
  const { isRTL, href } = useLanguage();
  const c = isRTL ? content.ar : content.en;

  return (
    <>
      <PageHero title={c.title} subtitle={c.subtitle} />

      <section className="py-14 sm:py-20 bg-white relative overflow-hidden">
        <TechBackground variant="light" />
        <div className="container-wide relative z-10">
          <AnimatedSection className="max-w-3xl mx-auto">
            <p className="text-slate-600 text-lg leading-relaxed mb-10 text-center">{c.body}</p>
            <article className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm">
              <p className="text-sm font-semibold text-brand-primary mb-3">{c.tag}</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-4">{c.articleTitle}</h2>
              <p className="text-slate-600 leading-relaxed mb-6">{c.articleSummary}</p>
              <a href={href('/blog/building-digital-trust-syria')} className="btn-primary px-6 py-3 inline-flex">{c.readMore}</a>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm mt-5">
              <p className="text-sm font-semibold text-brand-primary mb-3">{c.tag}</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-4">{isRTL ? 'من الأوراق إلى الإعداد الرقمي: عصر جديد للمصارف السورية' : 'From Paperwork to Digital Onboarding: A New Era for Syrian Banking'}</h2>
              <p className="text-slate-600 leading-relaxed mb-6">{isRTL ? 'كيف يمكن للإعداد الرقمي أن يساعد المؤسسات المالية السورية على تحسين تجربة العملاء وتحديث عمليات التحقق.' : 'How digital onboarding can help Syrian financial institutions improve customer experience and modernise verification workflows.'}</p>
              <a href={href('/blog/digital-onboarding-syrian-banking')} className="btn-primary px-6 py-3 inline-flex">{c.readMore}</a>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm mt-5">
              <p className="text-sm font-semibold text-brand-primary mb-3">{c.tag}</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-4">{isRTL ? 'ثقة بلا حدود: ربط سوريا بالاقتصاد الرقمي العالمي' : 'Trust Without Borders: Connecting Syria to the Global Digital Economy'}</h2>
              <p className="text-slate-600 leading-relaxed mb-6">{isRTL ? 'كيف يمكن للهوية الرقمية أن تدعم مشاركة سوريا في الاقتصاد الرقمي العالمي.' : 'How digital identity can support Syria’s participation in the global digital economy.'}</p>
              <a href={href('/blog/trust-without-borders')} className="btn-primary px-6 py-3 inline-flex">{c.readMore}</a>
            </article>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
