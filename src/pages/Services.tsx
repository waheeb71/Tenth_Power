import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Settings, Layers, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEO from '../components/SEO';

const Services: React.FC = () => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const services = [
    {
      icon: Shield,
      title: isAr ? 'أعمال الزجاج' : 'Glass Works',
      description: isAr
        ? 'تركيب وصيانة جميع أنواع الزجاج المعماري والديكوري بأحدث التقنيات وأعلى معايير السلامة.'
        : 'Installation and maintenance of all types of architectural and decorative glass with the latest technologies and highest safety standards.',
      image: '/images/al-quwwa-al-ashira-glass-facade-riyadh-2024.jpg',
      alt: isAr ? 'واجهة زجاجية معمارية من تنفيذ القوة العاشرة في الرياض' : 'Architectural glass facade by The Tenth Power in Riyadh',
      features: isAr
        ? ['زجاج السيكوريت والمقسى', 'الواجهات الزجاجية', 'النوافذ والأبواب الزجاجية', 'الزجاج الملون والديكوري', 'زجاج العزل الحراري']
        : ['Securit & tempered glass', 'Glass facades', 'Glass windows & doors', 'Tinted & decorative glass', 'Thermal insulation glass'],
    },
    {
      icon: Settings,
      title: isAr ? 'أعمال الألمنيوم' : 'Aluminum Works',
      description: isAr
        ? 'تصنيع وتركيب هياكل الألمنيوم والنوافذ والأبواب بجودة عالية ومقاسات مخصصة لكل مشروع.'
        : 'Manufacturing and installation of aluminum structures, windows, and doors with high quality and custom dimensions for each project.',
      image: '/images/al-quwwa-al-ashira-aluminum-jeddah-2024.jpeg',
      alt: isAr ? 'أعمال ألمنيوم ونوافذ من تنفيذ القوة العاشرة في جدة' : 'Aluminum and window works by The Tenth Power in Jeddah',
      features: isAr
        ? ['نوافذ وأبواب الألمنيوم', 'الواجهات الألمنيوم المركبة', 'الهياكل المعدنية', 'الحواجز والدرابزين', 'أنظمة التهوية']
        : ['Aluminum windows & doors', 'Composite aluminum facades', 'Metal structures', 'Barriers & railings', 'Ventilation systems'],
    },
    {
      icon: Layers,
      title: isAr ? 'أعمال الاستانلس ستيل' : 'Stainless Steel Works',
      description: isAr
        ? 'تصميم وتنفيذ التركيبات المعدنية المصنوعة من الاستانلس ستيل بجودة عالية ولمسة عصرية أنيقة.'
        : 'Design and implementation of high-quality stainless steel installations with a modern, elegant touch.',
      image: '/images/al-quwwa-al-ashira-stainless-steel-khobar-2023.jpeg',
      alt: isAr ? 'أعمال استانلس ستيل من تنفيذ القوة العاشرة في الخبر' : 'Stainless steel works by The Tenth Power in Khobar',
      features: isAr
        ? ['درابزين الاستانلس ستيل', 'الواجهات والمداخل المعدنية', 'القواطع الداخلية', 'التركيبات الديكورية', 'أعمال التلميع والصيانة']
        : ['Stainless steel railings', 'Metal facades & entrances', 'Interior partitions', 'Decorative installations', 'Polishing & maintenance'],
    },
  ];

  const process = [
    { step: '01', title: isAr ? 'التشاور والتقييم' : 'Consultation & Assessment', description: isAr ? 'نبدأ بفهم احتياجاتكم ومعاينة الموقع وتقييم المشروع بدقة.' : 'We start by understanding your needs, surveying the site, and assessing the project precisely.' },
    { step: '02', title: isAr ? 'التصميم والتخطيط' : 'Design & Planning', description: isAr ? 'نضع تصميماً مفصلاً وخطة زمنية واضحة مع عرض سعر شفاف.' : 'We create a detailed design and a clear timeline with a transparent quote.' },
    { step: '03', title: isAr ? 'التنفيذ والمتابعة' : 'Execution & Follow-up', description: isAr ? 'ننفذ بأيدي فنيين معتمدين مع إشراف هندسي ومتابعة مستمرة.' : 'We execute with certified technicians, engineering supervision, and continuous follow-up.' },
    { step: '04', title: isAr ? 'التسليم والضمان' : 'Delivery & Warranty', description: isAr ? 'نسلم المشروع في الموعد مع ضمان شامل على جودة الأعمال.' : 'We deliver on time with a comprehensive warranty on workmanship.' },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <SEO
        title={isAr ? 'خدماتنا | زجاج سيكوريت وألمنيوم واستانلس ستيل في الرياض — القوة العاشرة' : 'Our Services | Securit Glass, Aluminum & Stainless Steel in Riyadh — The Tenth Power'}
        description="خدمات القوة العاشرة: تركيب زجاج سيكوريت وواجهات زجاجية، نوافذ وأبواب ألمنيوم، درابزين استانلس ستيل في الرياض والسعودية. جودة عالمية وضمان شامل — اطلب عرض سعر مجاني."
        keywords="تركيب زجاج سيكوريت, واجهات زجاجية الرياض, نوافذ ألمنيوم, أبواب ألمنيوم, درابزين استانلس ستيل, قواطع زجاجية, زجاج عزل حراري"
        path="/services"
        breadcrumbs={[
          { name: isAr ? 'الرئيسية' : 'Home', path: '/' },
          { name: isAr ? 'خدماتنا' : 'Services', path: '/services' },
        ]}
      />

      {/* Hero */}
      <section className="section-padding !pb-0">
        <div className="container-site">
          <div className="max-w-3xl flex flex-col gap-5">
            <p className="eyebrow">{isAr ? 'خدماتنا' : 'Our Services'}</p>
            <h1 className="heading-display text-4xl sm:text-5xl">
              {isAr
                ? 'خدمات متخصصة في الزجاج والألمنيوم والاستانلس'
                : 'Specialized services in glass, aluminum, and stainless steel'}
            </h1>
            <p className="text-lg md:text-xl text-[var(--muted)] leading-relaxed text-pretty">
              {isAr
                ? 'نقدم مجموعة شاملة من الخدمات المتخصصة من التصميم إلى التركيب والصيانة، بمعايير جودة عالمية وضمان شامل.'
                : 'We offer a comprehensive range of specialized services from design to installation and maintenance, with global quality standards and a full warranty.'}
            </p>
          </div>
        </div>
      </section>

      {/* Services - alternating */}
      <section className="section-padding">
        <div className="container-site flex flex-col gap-20 md:gap-28">
          {services.map((service, index) => (
            <article
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              <div className={`flex flex-col gap-5 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-md bg-[var(--accent-soft)]">
                    <service.icon className="w-6 h-6 text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <h2 className="heading-display text-2xl md:text-3xl">{service.title}</h2>
                </div>

                <p className="text-lg text-[var(--muted)] leading-relaxed">{service.description}</p>

                <ul className="flex flex-col gap-2.5">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                      <span className="text-[var(--foreground)]">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact" className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)] transition-colors">
                  <span>{isAr ? 'اطلب هذه الخدمة' : 'Request This Service'}</span>
                  <Arrow className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className={`rounded-lg overflow-hidden border border-[var(--border)] ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <img
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-[320px] md:h-[400px] object-cover"
                  loading="lazy"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="container-site section-padding">
          <div className="flex flex-col gap-3 mb-12 max-w-2xl">
            <p className="eyebrow">{isAr ? 'آلية العمل' : 'Our Process'}</p>
            <h2 className="heading-display text-3xl md:text-4xl">
              {isAr ? 'منهجية واضحة لضمان نجاح كل مشروع' : 'A clear methodology to ensure every project succeeds'}
            </h2>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <li key={index} className="flex flex-col gap-3 p-6 rounded-lg border border-[var(--border)] bg-[var(--background)]">
                <span className="text-4xl font-extrabold text-[var(--border)] leading-none" aria-hidden="true">
                  {step.step}
                </span>
                <h3 className="text-lg font-bold text-[var(--foreground)]">{step.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5">
            <h2 className="heading-display text-3xl md:text-4xl">
              {isAr ? 'مستعدون لبدء مشروعكم؟' : 'Ready to start your project?'}
            </h2>
            <p className="text-lg text-[var(--muted)] leading-relaxed max-w-xl text-pretty">
              {isAr
                ? 'تواصلوا معنا الآن واحصلوا على استشارة مجانية وعرض سعر مفصل خلال 24 ساعة.'
                : 'Contact us now for a free consultation and a detailed quote within 24 hours.'}
            </p>
            <Link to="/contact" className="btn-primary text-base">
              <span>{isAr ? 'احصل على عرض سعر مجاني' : 'Get a Free Quote'}</span>
              <Arrow className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
