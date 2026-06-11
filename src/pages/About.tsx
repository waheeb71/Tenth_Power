import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, Target, Eye, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEO from '../components/SEO';

const About: React.FC = () => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const values = [
    {
      icon: Award,
      title: isAr ? 'الجودة والإتقان' : 'Quality & Craftsmanship',
      description: isAr
        ? 'نحرص على تنفيذ وتركيب أعمال الزجاج والألمنيوم بأعلى معايير الجودة العالمية.'
        : 'We execute and install glass and aluminum works to the highest global quality standards.',
    },
    {
      icon: Users,
      title: isAr ? 'فريق متخصص' : 'Specialized Team',
      description: isAr
        ? 'فريقنا يضم فنيين ومهندسين ذوي خبرة عالية في تركيب الزجاج والألمنيوم والاستانلس.'
        : 'Our team includes highly experienced technicians and engineers in glass, aluminum, and stainless steel.',
    },
    {
      icon: Target,
      title: isAr ? 'الدقة في التنفيذ' : 'Precision in Execution',
      description: isAr
        ? 'نلتزم بالدقة في القياسات والتركيب لضمان أفضل النتائج في كل مشروع.'
        : 'We are committed to precision in measurements and installation to ensure the best results in every project.',
    },
    {
      icon: Eye,
      title: isAr ? 'رؤية مستقبلية' : 'Forward-Looking Vision',
      description: isAr
        ? 'نسعى لتقديم حلول تركيب حديثة ومبتكرة تواكب التطور المعماري في المملكة.'
        : 'We strive to provide modern, innovative installation solutions in line with architectural development in the Kingdom.',
    },
  ];

  const milestones = [
    { value: '2008', label: isAr ? 'سنة التأسيس' : 'Founded' },
    { value: '500+', label: isAr ? 'مشروع منجز' : 'Projects Completed' },
    { value: '15+', label: isAr ? 'سنة خبرة' : 'Years of Experience' },
    { value: '6', label: isAr ? 'مدن نخدمها' : 'Cities Served' },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <SEO
        title={isAr ? 'من نحن | القوة العاشرة للزجاج والألمنيوم في الرياض' : 'About Us | The Tenth Power Glass & Aluminum in Riyadh'}
        description="تعرف على القوة العاشرة للمقاولات العامة — شركة سعودية تأسست عام 2008 متخصصة في الواجهات الزجاجية وأعمال الألمنيوم والاستانلس ستيل، بخبرة تتجاوز 15 عاماً و500+ مشروع منجز."
        keywords="شركة زجاج الرياض, من نحن القوة العاشرة, شركة ألمنيوم السعودية, مقاولات زجاج, خبرة تركيب زجاج"
        path="/about"
        breadcrumbs={[
          { name: isAr ? 'الرئيسية' : 'Home', path: '/' },
          { name: isAr ? 'من نحن' : 'About Us', path: '/about' },
        ]}
      />

      {/* Hero */}
      <section className="section-padding !pb-0">
        <div className="container-site">
          <div className="max-w-3xl flex flex-col gap-5">
            <p className="eyebrow">{isAr ? 'من نحن' : 'About Us'}</p>
            <h1 className="heading-display text-4xl sm:text-5xl">
              {isAr
                ? 'خبرة سعودية في صناعة الواجهات منذ 2008'
                : 'Saudi expertise in facade craftsmanship since 2008'}
            </h1>
            <p className="text-lg md:text-xl text-[var(--muted)] leading-relaxed text-pretty">
              {isAr
                ? 'القوة العاشرة للمقاولات العامة — شريكك الموثوق في تنفيذ الواجهات الزجاجية وأعمال الألمنيوم والاستانلس ستيل بمعايير عالمية.'
                : 'The Tenth Power General Contracting — your trusted partner in glass facades, aluminum, and stainless steel works to global standards.'}
            </p>
          </div>

          {/* Milestones */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-12 md:mt-16 py-10 border-y border-[var(--border)]">
            {milestones.map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center gap-1">
                <dd className="text-3xl md:text-4xl font-extrabold tracking-tight text-[var(--foreground)]">{item.value}</dd>
                <dt className="text-sm font-medium text-[var(--muted)]">{item.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-5">
              <p className="eyebrow">{isAr ? 'قصتنا' : 'Our Story'}</p>
              <h2 className="heading-display text-3xl md:text-4xl">
                {isAr ? 'من ورشة صغيرة إلى شركة رائدة' : 'From a small workshop to a leading company'}
              </h2>
              <p className="text-lg text-[var(--muted)] leading-relaxed">
                {isAr ? (
                  <>
                    تأسست شركة <strong className="text-[var(--foreground)]">القوة العاشرة</strong> لتكون من الشركات المتميزة في مجال{' '}
                    <strong className="text-[var(--foreground)]">تركيب الزجاج والألمنيوم والاستانلس ستيل</strong> في المملكة العربية السعودية.
                  </>
                ) : (
                  <>
                    <strong className="text-[var(--foreground)]">The Tenth Power</strong> was founded to be a distinguished company in{' '}
                    <strong className="text-[var(--foreground)]">glass, aluminum, and stainless steel installation</strong> in Saudi Arabia.
                  </>
                )}
              </p>
              <p className="text-lg text-[var(--muted)] leading-relaxed">
                {isAr
                  ? 'نقدم خدماتنا في تنفيذ وتركيب الواجهات الزجاجية، الأبواب والنوافذ الألمنيوم، القواطع الداخلية، والدرابزينات المعدنية، بأعلى درجات الجودة والدقة في التنفيذ.'
                  : 'We provide services in glass facades, aluminum doors and windows, interior partitions, and metal railings, with the highest levels of quality and precision.'}
              </p>
              <Link to="/projects" className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)] transition-colors">
                <span>{isAr ? 'استعرض أعمالنا' : 'View Our Work'}</span>
                <Arrow className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-lg overflow-hidden border border-[var(--border)]">
              <img
                src="/images/al-quwwa-al-ashira-modern-facade-riyadh-2025-2.jpeg"
                alt={isAr ? 'واجهة معمارية حديثة من تنفيذ القوة العاشرة' : 'Modern architectural facade executed by The Tenth Power'}
                className="w-full h-[400px] lg:h-[480px] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="container-site section-padding">
          <div className="flex flex-col gap-3 mb-12 max-w-2xl">
            <p className="eyebrow">{isAr ? 'قيمنا' : 'Our Values'}</p>
            <h2 className="heading-display text-3xl md:text-4xl">
              {isAr ? 'مبادئ نلتزم بها في كل مشروع' : 'Principles we uphold in every project'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="flex flex-col gap-4 p-6 rounded-lg border border-[var(--border)] bg-[var(--background)]">
                <value.icon className="w-8 h-8 text-[var(--accent)]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[var(--foreground)]">{value.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex flex-col gap-4 p-8 md:p-10 rounded-lg border border-[var(--border)] bg-[var(--surface)]">
              <Eye className="w-9 h-9 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="text-2xl font-extrabold text-[var(--foreground)]">{isAr ? 'رؤيتنا' : 'Our Vision'}</h2>
              <p className="text-lg text-[var(--muted)] leading-relaxed">
                {isAr
                  ? 'أن نكون الشركة الرائدة والمفضلة في مجال تركيب الزجاج والألمنيوم والاستانلس ستيل، من خلال تقديم حلول تنفيذية دقيقة وجودة تفوق التوقعات.'
                  : 'To be the leading and preferred company in glass, aluminum, and stainless steel installation, through precise execution and quality that exceeds expectations.'}
              </p>
            </div>

            <div className="flex flex-col gap-4 p-8 md:p-10 rounded-lg border border-[var(--border)] bg-[var(--surface)]">
              <Target className="w-9 h-9 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="text-2xl font-extrabold text-[var(--foreground)]">{isAr ? 'رسالتنا' : 'Our Mission'}</h2>
              <p className="text-lg text-[var(--muted)] leading-relaxed">
                {isAr
                  ? 'تقديم خدمات تركيب الزجاج والألمنيوم بأعلى معايير الجودة والالتزام بالمواعيد، مع الحرص على تحقيق رضا العملاء وبناء علاقات مستدامة قائمة على الثقة.'
                  : 'To provide glass and aluminum installation services with the highest quality standards and on-time delivery, ensuring customer satisfaction and lasting relationships built on trust.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16 md:pb-24">
        <div className="container-site">
          <div className="rounded-lg bg-[var(--dark)] text-[var(--dark-foreground)] p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-balance">
                {isAr ? 'لنبنِ مشروعكم القادم معاً' : "Let's build your next project together"}
              </h2>
              <p className="mt-2 text-white/60 leading-relaxed">
                {isAr ? 'استشارة مجانية وعرض سعر خلال 24 ساعة.' : 'Free consultation and a quote within 24 hours.'}
              </p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0">
              {isAr ? 'تواصل معنا' : 'Contact Us'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
