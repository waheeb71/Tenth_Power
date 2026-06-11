import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();

  const navigation = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.services'), href: '/services' },
    { name: t('nav.projects'), href: '/projects' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[var(--border)]">
      {/* Top strip */}
      <div className="hidden lg:block bg-[var(--dark)] text-[var(--dark-foreground)]">
        <div className="container-site flex items-center justify-between h-9 text-xs">
          <p className="font-medium">
            {language === 'ar'
              ? 'الرياض، المملكة العربية السعودية — نخدم جميع مناطق المملكة'
              : 'Riyadh, Saudi Arabia — Serving all regions of the Kingdom'}
          </p>
          <a
            href="tel:+966532438253"
            className="flex items-center gap-2 hover:text-sky-300 transition-colors"
            dir="ltr"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>+966 53 243 8253</span>
          </a>
        </div>
      </div>

      <div className="container-site">
        <div className="flex justify-between items-center h-[4.5rem]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3" aria-label={language === 'ar' ? 'القوة العاشرة - الصفحة الرئيسية' : 'The Tenth Power - Home'}>
            <img
              src="/logo.png"
              alt={language === 'ar' ? 'شعار القوة العاشرة' : 'The Tenth Power logo'}
              className="w-11 h-11 object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-extrabold text-[var(--foreground)] tracking-tight">
                {language === 'ar' ? 'القوة العاشرة' : 'The Tenth Power'}
              </span>
              <span className="text-[11px] font-medium text-[var(--muted)]">
                {language === 'ar' ? 'للزجاج والألمنيوم والمقاولات' : 'Glass, Aluminum & Contracting'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
            {navigation.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`px-4 py-2 text-sm font-semibold transition-colors duration-200 border-b-2 ${
                  isActive(item.href)
                    ? 'text-[var(--accent)] border-[var(--accent)]'
                    : 'text-[var(--foreground)] border-transparent hover:text-[var(--accent)]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
              aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'ar' ? 'EN' : 'ع'}</span>
            </button>
            <Link to="/contact" className="btn-primary !py-2.5 !px-5 text-sm">
              {language === 'ar' ? 'اطلب عرض سعر' : 'Get a Quote'}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-[var(--foreground)] hover:bg-[var(--accent-soft)] transition-colors"
            aria-expanded={isMenuOpen}
            aria-label={language === 'ar' ? 'فتح القائمة' : 'Open menu'}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-[var(--border)] py-3 animate-fade-in">
            <nav className="flex flex-col gap-1" aria-label={language === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}>
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={`px-3 py-2.5 rounded-md text-base font-semibold transition-colors ${
                    isActive(item.href)
                      ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'text-[var(--foreground)] hover:bg-[var(--accent-soft)]'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-3 px-3 pt-3">
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="btn-primary flex-1 !py-2.5 text-sm"
              >
                {language === 'ar' ? 'اطلب عرض سعر' : 'Get a Quote'}
              </Link>
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-2.5 rounded-md border border-[var(--border)] text-sm font-semibold text-[var(--foreground)]"
              >
                <Globe className="w-4 h-4" />
                <span>{language === 'ar' ? 'EN' : 'ع'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
