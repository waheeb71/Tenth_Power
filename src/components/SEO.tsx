import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://stunning-bubblegum-f108c3.netlify.app';
const SITE_NAME = 'القوة العاشرة للزجاج والألمنيوم';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  /** Route path, e.g. "/services" — used to build the canonical URL */
  path?: string;
  /** Breadcrumb trail for BreadcrumbList schema */
  breadcrumbs?: BreadcrumbItem[];
}

const SEO: React.FC<SEOProps> = ({
  title = 'القوة العاشرة للزجاج والألمنيوم | واجهات زجاجية ومقاولات في الرياض',
  description = 'القوة العاشرة للمقاولات العامة — متخصصون في الواجهات الزجاجية، زجاج السيكوريت، أعمال الألمنيوم والاستانلس ستيل في الرياض والمملكة العربية السعودية. خبرة تتجاوز 15 عاماً.',
  keywords = 'زجاج سيكوريت الرياض, واجهات زجاجية, أعمال ألمنيوم, درابزين استانلس ستيل, مقاولات عامة الرياض, تركيب زجاج, شركة زجاج السعودية',
  image = '/images/al-quwwa-al-ashira-glass-facade-riyadh-2024.jpg',
  path = '/',
  breadcrumbs,
}) => {
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  const businessSchema = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': `${SITE_URL}/#business`,
    name: 'القوة العاشرة للمقاولات العامة',
    alternateName: 'The Tenth Power General Contracting',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    image: imageUrl,
    description:
      'القوة العاشرة للمقاولات العامة متخصصة في الواجهات الزجاجية، زجاج السيكوريت، أعمال الألمنيوم والاستانلس ستيل في الرياض والمملكة العربية السعودية.',
    priceRange: '$$',
    telephone: '+966532438253',
    email: 'Zjajkryt78@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'شارع الملك فهد، حي العليا',
      addressLocality: 'الرياض',
      addressRegion: 'منطقة الرياض',
      postalCode: '12345',
      addressCountry: 'SA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 24.7136,
      longitude: 46.6753,
    },
    areaServed: [
      { '@type': 'City', name: 'الرياض' },
      { '@type': 'City', name: 'جدة' },
      { '@type': 'City', name: 'الدمام' },
      { '@type': 'Country', name: 'المملكة العربية السعودية' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '08:00',
      closes: '18:00',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+966532438253',
        contactType: 'customer service',
        areaServed: 'SA',
        availableLanguage: ['Arabic', 'English'],
        email: 'Zjajkryt78@gmail.com',
      },
    ],
    sameAs: [
      'https://www.facebook.com/share/1B76d6yTDp',
      'https://www.instagram.com/ZJJ4021',
      'https://www.tiktok.com/@user0532438253',
      'https://www.snapchat.com/add/zjjskryt24',
    ],
    foundingDate: '2008',
    founder: {
      '@type': 'Person',
      name: 'عبدالله عبده احمد هزاوي',
    },
  };

  const breadcrumbSchema =
    breadcrumbs && breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            item: `${SITE_URL}${crumb.path === '/' ? '/' : crumb.path}`,
          })),
        }
      : null;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="القوة العاشرة للمقاولات العامة" />
      <meta name="robots" content="index, follow, max-image-preview:large" />

      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph Meta Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="ar_SA" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {/* Structured Data */}
      <script type="application/ld+json">{JSON.stringify(businessSchema)}</script>
      {breadcrumbSchema && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      )}

      {/* Preconnect for Performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    </Helmet>
  );
};

export default SEO;
