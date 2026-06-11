import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShieldCheck, Ruler, Wrench, ClipboardCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEO from '../components/SEO';

const Home: React.FC = () => {
  const { t, language } = useLanguage();
  const isAr = language === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const stats = [
    { value: '15+', label: isAr ? 'سنة خبرة' : 'Years of Experience' },
    { value: '500+', label: isAr ? 'مشروع منجز' : 'Completed Projects' },
    { value: '6', label: isAr ? 'مدن نخدمها' : 'Cities Served' },
    { value: '98%', label: isAr ? 'رضا العملاء' : 'Client Satisfaction' },
  ];

  const services = [
    {
      title: t('services.glass.title'),
      description: t('services.glass.description'),
      image: '/images/al-quwwa-al-ashira-custom-glass-riyadh-2025-1.jpg',
      alt: isAr ? 'أعمال زجاج معماري مخصصة نفذتها القوة العاشرة في الرياض' : 'Custom architectural glass works by The Tenth Power in Riyadh',
    },
    {
      title: t('services.aluminum.title'),
      description: t('services.aluminum.description'),
      image: '/images/al-quwwa-al-ashira-aluminum-jeddah-2024.jpeg',
      alt: isAr ? 'أعمال ألمنيوم ونوافذ نفذتها القوة العاشرة في جدة' : 'Aluminum and window works by The Tenth Power in Jeddah',
    },
    {
      title: t('services.stainless.title'),
      description: t('services.stainless.description'),
      image: '/images/al-quwwa-al-ashira-stainless-steel-khobar-2023.jpeg',
      alt: isAr ? 'أعمال استانلس ستيل نفذتها القوة العاشرة في الخبر' : 'Stainless steel works by The Tenth Power in Khobar',
    },
  ];

  const whyUs = [
    {
      number: '01',
      icon: ShieldCheck,
      title: isAr ? 'جودة بمعايير عالمية' : 'World-Class Quality',
      description: isAr
        ? 'نلتزم بأعلى معايير الجودة في اختيار المواد والتنفيذ، مع ضمان شامل على جميع الأعمال.'
        : 'We adhere to the highest quality standards in materials and execution, with a comprehensive warranty on all works.',
    },
    {
      number: '02',
      icon: Ruler,
      title: isAr ? 'فريق هندسي محترف' : 'Professional Engineering Team',
      description: isAr
        ? 'مهندسون وفنيون معتمدون بخبرة تتجاوز 15 عاماً في المشاريع المعمارية المتميزة.'
        : 'Certified engineers and technicians with over 15 years of experience in distinguished architectural projects.',
    },
    {
      number: '03',
      icon: ClipboardCheck,
      title: isAr ? 'التزام تام بالمواعيد' : 'Full Commitment to Deadlines',
      description: isAr
        ? 'خطط تنفيذ واضحة وتسليم المشاريع في الوقت المحدد دون المساس بالجودة.'
        : 'Clear execution plans and on-time project delivery without compromising quality.',
    },
  ];

  const featuredProjects = [
    {
      image: '/images/al-quwwa-al-ashira-modern-facade-riyadh-2025-2.jpeg',
      title: isAr ? 'واجهة زجاجية حديثة' : 'Modern Glass Facade',
      location: isAr ? 'الرياض' : 'Riyadh',
    },
    {
      image: '/images/al-quwwa-al-ashira-commercial-glass-riyadh-2025-6.jpg',
      title: isAr ? 'زجاج تجاري' : 'Commercial Glass',
      location: isAr ? 'الرياض' : 'Riyadh',
    },
    {
      image: '/images/al-quwwa-al-ashira-glass-ceiling-riyadh-2025-10.jpg',
      title: isAr ? 'سقف زجاجي' : 'Glass Ceiling',
      location: isAr ? 'الرياض' : 'Riyadh',
    },
    {
      image: '/images/al-quwwa-al-ashira-automatic-doors-riyadh-2025-7.jpg',
      title: isAr ? 'أبواب أوتوماتيكية' : 'Automatic Doors',
      location: isAr ? 'الرياض' : 'Riyadh',
    },
    {
      image: '/images/al-quwwa-al-ashira-decorative-glass-riyadh-2025-9.jpg',
      title: isAr ? 'زجاج ديكوري' : 'Decorative Glass',
      location: isAr ? 'الرياض' : 'Riyadh',
    },
    {
      image: '/images/al-quwwa-al-ashira-smart-glass-riyadh-2025-3.jpg',
      title: isAr ? 'زجاج ذكي' : 'Smart Glass',
      location: isAr ? 'الرياض' : 'Riyadh',
    },
  ];

  const process = [
    { step: '1', icon: ClipboardCheck, title: isAr ? 'استشارة ومعاينة' : 'Consultation & Survey', description: isAr ? 'معاينة الموقع وفهم متطلباتكم بدقة' : 'Site survey and precise understanding of your requirements' },
    { step: '2', icon: Ruler, title: isAr ? 'تصميم وعرض سعر' : 'Design & Quotation', description: isAr ? 'تصميم مفصل وعرض سعر شفاف خلال 24 ساعة' : 'Detailed design and transparent quote within 24 hours' },
    { step: '3', icon: Wrench, title: isAr ? 'تنفيذ احترافي' : 'Professional Execution', description: isAr ? 'تنفيذ بأيدي فنيين معتمدين وإشراف هندسي' : 'Execution by certified technicians with engineering supervision' },
    { step: '4', icon: ShieldCheck, title: isAr ? 'تسليم وضمان' : 'Delivery & Warranty', description: isAr ? 'تسليم في الموعد مع ضمان شامل على الأعمال' : 'On-time delivery with a comprehensive warranty' },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <SEO
        title="القوة العاشرة للزجاج والألمنيوم | واجهات زجاجية ومقاولات في الرياض"
        description="شركة سعودية رائدة في الواجهات الزجاجية، زجاج السيكوريت، أعمال الألمنيوم والاستانلس ستيل في الرياض. خبرة 15+ عاماً و500+ مشروع منجز. اطلب عرض سعر مجاني."
        keywords="زجاج سيكوريت الرياض, واجهات زجاجية, تركيب زجاج الرياض, أعمال ألمنيوم, أبواب ألمنيوم, درابزين استانلس ستيل, شركة مقاولات الرياض"
        path="/"
        breadcrumbs={[{ name: isAr ? 'الرئيسية' : 'Home', path: '/' }]}
      />

      {/* Hero Section */}
      <section className="section-padding !pb-0">
        <div className="container-site">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
            <p className="eyebrow">{isAr ? 'زجاج · ألمنيوم · استانلس ستيل' : 'Glass · Aluminum · Stainless Steel'}</p>
            <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl">
              {isAr ? (
                <>
                  واجهات زجاجية وأعمال ألمنيوم{' '}
                  <span className="text-[var(--accent)]">بمعايير عالمية</span>
                </>
              ) : (
                <>
                  Glass facades and aluminum works{' '}
                  <span className="text-[var(--accent)]">to global standards</span>
                </>
              )}
            </h1>
            <p className="text-lg md:text-xl text-[var(--muted)] leading-relaxed max-w-2xl text-pretty">
              {t('home.hero.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/contact" className="btn-primary text-base">
                <span>{isAr ? 'اطلب عرض سعر مجاني' : 'Get a Free Quote'}</span>
                <Arrow className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link to="/projects" className="btn-secondary text-base">
                {t('home.hero.explore')}
              </Link>
            </div>
          </div>

          {/* Hero image */}
          <div className="mt-12 md:mt-16 rounded-lg overflow-hidden border border-[var(--border)]">
            <img
              src="/images/al-quwwa-al-ashira-glass-facade-riyadh-2024.jpg"
              alt={isAr ? 'واجهة زجاجية معمارية نفذتها القوة العاشرة في الرياض' : 'Architectural glass facade executed by The Tenth Power in Riyadh'}
              className="w-full h-[320px] sm:h-[420px] lg:h-[560px] object-cover"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-b border-[var(--border)]" aria-label={isAr ? 'إحصائيات الشركة' : 'Company statistics'}>
        <div className="container-site py-12 md:py-16">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center text-center gap-1">
                <dd className="text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--foreground)]">
                  {stat.value}
                </dd>
                <dt className="text-sm font-medium text-[var(--muted)]">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="flex flex-col gap-3">
              <p className="eyebrow">{isAr ? 'خدماتنا' : 'Our Services'}</p>
              <h2 className="heading-display text-3xl md:text-4xl">
                {isAr ? 'حلول متكاملة من التصميم إلى التسليم' : 'Integrated solutions from design to delivery'}
              </h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)] transition-colors shrink-0">
              <span>{isAr ? 'جميع الخدمات' : 'All Services'}</span>
              <Arrow className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <article key={index} className="card-clean flex flex-col">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="h-56 w-full object-cover"
                  loading="lazy"
                />
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <h3 className="text-xl font-bold text-[var(--foreground)]">{service.title}</h3>
                  <p className="text-[var(--muted)] leading-relaxed text-sm flex-1">{service.description}</p>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)] transition-colors"
                  >
                    <span>{isAr ? 'اقرأ المزيد' : 'Read More'}</span>
                    <Arrow className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="container-site section-padding">
          <div className="flex flex-col gap-3 mb-12 max-w-2xl">
            <p className="eyebrow">{isAr ? 'لماذا القوة العاشرة' : 'Why The Tenth Power'}</p>
            <h2 className="heading-display text-3xl md:text-4xl">
              {isAr ? 'شريك موثوق لمشاريعكم المعمارية' : 'A trusted partner for your architectural projects'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {whyUs.map((item, index) => (
              <div key={index} className="flex flex-col gap-4">
                <span className="text-5xl font-extrabold text-[var(--border)] leading-none" aria-hidden="true">
                  {item.number}
                </span>
                <div className="flex items-center gap-3">
                  <item.icon className="w-6 h-6 text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-[var(--foreground)]">{item.title}</h3>
                </div>
                <p className="text-[var(--muted)] leading-relaxed text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="section-padding">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="flex flex-col gap-3">
              <p className="eyebrow">{isAr ? 'أعمالنا' : 'Our Work'}</p>
              <h2 className="heading-display text-3xl md:text-4xl">
                {isAr ? 'مشاريع مختارة من أعمالنا' : 'Selected projects from our portfolio'}
              </h2>
            </div>
            <Link to="/projects" className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)] transition-colors shrink-0">
              <span>{isAr ? 'جميع المشاريع' : 'All Projects'}</span>
              <Arrow className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredProjects.map((project, index) => (
              <Link
                key={index}
                to="/projects"
                className="group relative rounded-lg overflow-hidden border border-[var(--border)]"
              >
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.location}`}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 pt-12">
                  <h3 className="text-white font-bold">{project.title}</h3>
                  <p className="text-white/70 text-sm">{project.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="container-site section-padding">
          <div className="flex flex-col gap-3 mb-12 max-w-2xl">
            <p className="eyebrow">{isAr ? 'آلية العمل' : 'How We Work'}</p>
            <h2 className="heading-display text-3xl md:text-4xl">
              {isAr ? 'من الفكرة إلى التسليم في أربع خطوات' : 'From idea to delivery in four steps'}
            </h2>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <li key={index} className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[var(--accent)] text-white font-bold text-sm">
                    {item.step}
                  </span>
                  <item.icon className="w-5 h-5 text-[var(--muted)]" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-[var(--foreground)]">{item.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5">
            <h2 className="heading-display text-3xl md:text-4xl">
              {isAr ? 'جاهزون لتحويل رؤيتكم إلى واقع؟' : 'Ready to turn your vision into reality?'}
            </h2>
            <p className="text-lg text-[var(--muted)] leading-relaxed max-w-xl text-pretty">
              {isAr
                ? 'تواصلوا معنا اليوم واحصلوا على استشارة مجانية وعرض سعر لمشروعكم القادم.'
                : 'Contact us today for a free consultation and a quote for your next project.'}
            </p>
            <Link to="/contact" className="btn-primary text-base">
              <span>{isAr ? 'ابدأ مشروعك معنا' : 'Start Your Project'}</span>
              <Arrow className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
