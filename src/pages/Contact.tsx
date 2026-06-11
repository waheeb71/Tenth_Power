// src/pages/ContactPage.tsx
import { useLanguage } from '../contexts/LanguageContext';
import ContactForm from '../components/contact/ContactForm';
import ContactInfo from '../components/contact/ContactInfo';
import ContactMap from '../components/contact/ContactMap';
import SEO from '../components/SEO';

const ContactPage: React.FC = () => {
  const { t, language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <SEO
        title={isAr ? 'تواصل معنا | اطلب عرض سعر مجاني — القوة العاشرة للزجاج والألمنيوم' : 'Contact Us | Get a Free Quote — The Tenth Power Glass & Aluminum'}
        description="تواصل مع القوة العاشرة للزجاج والألمنيوم في الرياض. استشارة مجانية وعرض سعر خلال 24 ساعة لأعمال الزجاج والألمنيوم والاستانلس ستيل. هاتف وواتساب: 0532438253"
        keywords="تواصل شركة زجاج الرياض, عرض سعر زجاج, عرض سعر ألمنيوم, رقم شركة زجاج, استشارة واجهات زجاجية"
        path="/contact"
        breadcrumbs={[
          { name: isAr ? 'الرئيسية' : 'Home', path: '/' },
          { name: isAr ? 'تواصل معنا' : 'Contact Us', path: '/contact' },
        ]}
      />

      {/* Hero */}
      <section className="section-padding !pb-10">
        <div className="container-site">
          <div className="max-w-3xl flex flex-col gap-5">
            <p className="eyebrow">{isAr ? 'تواصل معنا' : 'Contact Us'}</p>
            <h1 className="heading-display text-4xl sm:text-5xl">{t('contact.title')}</h1>
            <p className="text-lg md:text-xl text-[var(--muted)] leading-relaxed text-pretty">
              {isAr
                ? 'نحن هنا للإجابة على جميع استفساراتكم. أرسلوا رسالتكم وسنرد عليكم بعرض سعر خلال 24 ساعة.'
                : 'We are here to answer all your inquiries. Send us a message and we will reply with a quote within 24 hours.'}
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Form */}
            <div className="card-clean p-6 md:p-8">
              <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6">
                {isAr ? 'أرسل رسالة' : 'Send a Message'}
              </h2>
              <ContactForm />
            </div>

            {/* Info */}
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6">
                  {isAr ? 'معلومات التواصل' : 'Contact Information'}
                </h2>
                <ContactInfo />
              </div>
              <ContactMap />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
