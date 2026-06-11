import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const isAr = language === 'ar';

  const quickLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/services', label: t('nav.services') },
    { path: '/projects', label: t('nav.projects') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const services = isAr
    ? ['الواجهات الزجاجية', 'زجاج السيكوريت', 'أعمال الألمنيوم', 'الاستانلس ستيل', 'الصيانة والتركيب']
    : ['Glass Facades', 'Securit Glass', 'Aluminum Works', 'Stainless Steel', 'Maintenance & Installation'];

  const socials = [
    { href: 'https://www.facebook.com/share/1B76d6yTDp/', icon: Facebook, label: isAr ? 'فيسبوك' : 'Facebook' },
    { href: 'https://www.instagram.com/ZJJ4021', icon: Instagram, label: isAr ? 'إنستغرام' : 'Instagram' },
    { href: 'https://t.me/Ponamoha', icon: '/icons/telegram.svg', label: isAr ? 'تيليجرام' : 'Telegram', isImage: true },
    { href: 'https://wa.me/966532438253', icon: '/icons/whatsapp.svg', label: isAr ? 'واتساب' : 'WhatsApp', isImage: true },
    { href: 'https://www.snapchat.com/add/zjjskryt24', icon: '/icons/snapchat.svg', label: isAr ? 'سناب شات' : 'Snapchat', isImage: true },
    { href: 'https://www.tiktok.com/@user0532438253', icon: '/icons/tiktok.svg', label: isAr ? 'تيك توك' : 'TikTok', isImage: true },
  ];

  return (
    <footer className="bg-[var(--dark)] text-[var(--dark-foreground)]">
      {/* CTA strip */}
      <div className="border-b border-white/10">
        <div className="container-site py-12 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-balance">
              {isAr ? 'جاهزون لبدء مشروعكم القادم؟' : 'Ready to start your next project?'}
            </h2>
            <p className="mt-2 text-white/60 max-w-xl leading-relaxed">
              {isAr
                ? 'تواصلوا معنا اليوم واحصلوا على استشارة وعرض سعر مجاني خلال 24 ساعة.'
                : 'Contact us today for a free consultation and quote within 24 hours.'}
            </p>
          </div>
          <Link to="/contact" className="btn-primary shrink-0">
            {isAr ? 'اطلب عرض سعر مجاني' : 'Get a Free Quote'}
          </Link>
        </div>
      </div>

      {/* Main columns */}
      <div className="container-site py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt={isAr ? 'شعار القوة العاشرة' : 'The Tenth Power logo'}
                className="w-12 h-12 object-contain rounded-md bg-white/95 p-1"
              />
              <div className="leading-tight">
                <p className="text-base font-extrabold">{isAr ? 'القوة العاشرة' : 'The Tenth Power'}</p>
                <p className="text-xs text-white/50">{isAr ? 'للمقاولات العامة' : 'General Contracting'}</p>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              {isAr
                ? 'شركة سعودية رائدة في الواجهات الزجاجية وأعمال الألمنيوم والاستانلس ستيل، بخبرة تتجاوز 15 عاماً في تنفيذ المشاريع المعمارية.'
                : 'A leading Saudi company in glass facades, aluminum, and stainless steel works, with over 15 years of experience in architectural projects.'}
            </p>
            <div className="flex flex-wrap gap-2">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex items-center justify-center w-9 h-9 rounded-md bg-white/5 border border-white/10 hover:bg-[var(--accent)] hover:border-[var(--accent)] transition-colors duration-200"
                >
                  {social.isImage ? (
                    <img
                      src={social.icon as string}
                      alt=""
                      aria-hidden="true"
                      className="w-4 h-4 brightness-0 invert"
                    />
                  ) : (
                    <social.icon className="w-4 h-4" aria-hidden="true" />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label={isAr ? 'روابط سريعة' : 'Quick links'}>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-5">
              {isAr ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-white/70 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-5">
              {isAr ? 'خدماتنا' : 'Our Services'}
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to="/services"
                    className="text-sm text-white/70 hover:text-white transition-colors duration-200"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-5">
              {isAr ? 'تواصل معنا' : 'Contact Us'}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <div className="text-sm">
                  <p className="text-white/40 text-xs mb-0.5">{isAr ? 'هاتف' : 'Phone'}</p>
                  <a href="tel:+966532438253" dir="ltr" className="text-white/80 hover:text-white transition-colors">
                    +966 53 243 8253
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <div className="text-sm">
                  <p className="text-white/40 text-xs mb-0.5">{isAr ? 'البريد الإلكتروني' : 'Email'}</p>
                  <a href="mailto:Zjajkryt78@gmail.com" className="text-white/80 hover:text-white transition-colors break-all">
                    Zjajkryt78@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <div className="text-sm">
                  <p className="text-white/40 text-xs mb-0.5">{isAr ? 'الموقع' : 'Location'}</p>
                  <p className="text-white/80">{isAr ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>
            {isAr
              ? `© ${new Date().getFullYear()} القوة العاشرة للمقاولات العامة. جميع الحقوق محفوظة.`
              : `© ${new Date().getFullYear()} The Tenth Power General Contracting. All rights reserved.`}
          </p>
          <p>{isAr ? 'سجل تجاري — الرياض، السعودية' : 'CR — Riyadh, Saudi Arabia'}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
