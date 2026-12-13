import { useEffect } from 'react';
import { BUSINESS_INFO, SITE_URL } from '@/lib/constants';
import { useSpaData } from '@/hooks/useSpaData';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: {
    name: string;
    description: string;
    priceInr: number;
    durationMinutes: number;
    imageUrl: string;
  };
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  path,
  image = '/images/hero-spa.webp',
  type = 'website',
  noIndex = false,
  breadcrumbs,
  serviceSchema,
}: SeoHeadProps) {
  const { settings } = useSpaData();

  useEffect(() => {
    const fullTitle = title.includes('RealSparsh')
      ? title
      : `${title} | RealSparsh Spa — Satellite, Ahmedabad`;
    const canonicalUrl = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
    const ogImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

    document.title = fullTitle;

    upsertMeta('meta[name="description"]', { name: 'description', content: description });
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: noIndex ? 'noindex, nofollow' : 'index, follow',
    });
    upsertLink('canonical', canonicalUrl);

    // Open Graph
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: description,
    });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: type });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImage });
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'en_IN' });
    upsertMeta('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: BUSINESS_INFO.brandName,
    });

    // Twitter Card
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: description,
    });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImage });

    // Structured Data (LocalBusiness + Breadcrumbs + Optional Service)
    // Strictly truthful: zero invented ratings, review counts, or unverified opening hours.
    const graph: Record<string, unknown>[] = [];

    if (!noIndex) {
      const sameAs: string[] = [];
      if (settings.instagram_url) sameAs.push(settings.instagram_url);
      if (settings.facebook_url) sameAs.push(settings.facebook_url);
      if (settings.google_reviews_url) sameAs.push(settings.google_reviews_url);

      const localBusiness: Record<string, unknown> = {
        '@type': 'DaySpa',
        '@id': `${SITE_URL}/#localbusiness`,
        name: settings.brand_name || BUSINESS_INFO.brandName,
        url: SITE_URL,
        image: `${SITE_URL}/images/hero-spa.webp`,
        logo: `${SITE_URL}/brand/logo-primary.png`,
        telephone: `+91-${settings.primary_phone}`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS_INFO.streetAddress,
          addressLocality: BUSINESS_INFO.locality,
          addressRegion: BUSINESS_INFO.state,
          postalCode: BUSINESS_INFO.postalCode,
          addressCountry: 'IN',
        },
        areaServed: {
          '@type': 'City',
          name: 'Ahmedabad',
        },
        priceRange: '₹₹',
        currenciesAccepted: 'INR',
      };

      if (sameAs.length > 0) {
        localBusiness.sameAs = sameAs;
      }

      graph.push(localBusiness);

      if (breadcrumbs && breadcrumbs.length > 0) {
        graph.push({
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((b, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: b.name,
            item: `${SITE_URL}${b.path}`,
          })),
        });
      }

      if (serviceSchema) {
        graph.push({
          '@type': 'Service',
          name: serviceSchema.name,
          description: serviceSchema.description,
          image: serviceSchema.imageUrl.startsWith('http')
            ? serviceSchema.imageUrl
            : `${SITE_URL}${serviceSchema.imageUrl}`,
          provider: {
            '@id': `${SITE_URL}/#localbusiness`,
          },
          areaServed: {
            '@type': 'Place',
            name: 'Satellite, Ahmedabad, Gujarat',
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: serviceSchema.priceInr,
            availability: 'https://schema.org/InStock',
            url: canonicalUrl,
          },
        });
      }
    }

    const scriptId = 'realsparsh-jsonld';
    let jsonLdScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (graph.length > 0) {
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.id = scriptId;
        jsonLdScript.type = 'application/ld+json';
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
    } else if (jsonLdScript) {
      jsonLdScript.remove();
    }
  }, [title, description, path, image, type, noIndex, breadcrumbs, serviceSchema, settings]);

  return null;
}
