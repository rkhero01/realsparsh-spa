import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_BUSINESS_SETTINGS } from '@/lib/constants';
import { initAnalytics } from '@/lib/analytics';
import { spaRepository } from '@/services/spaRepository';
import type {
  BusinessSettings,
  GalleryItem,
  SpaPackage,
  SpaService,
  Testimonial,
} from '@/types';

interface SpaDataContextValue {
  settings: BusinessSettings;
  services: SpaService[];
  packages: SpaPackage[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  loading: boolean;
  refreshPublicData: () => Promise<void>;
}

const SpaDataContext = createContext<SpaDataContextValue | null>(null);

export function SpaDataProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<BusinessSettings>(DEFAULT_BUSINESS_SETTINGS);
  const [services, setServices] = useState<SpaService[]>([]);
  const [packages, setPackages] = useState<SpaPackage[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshPublicData = useCallback(async () => {
    try {
      const [s, svc, pkg, gal, test] = await Promise.all([
        spaRepository.getBusinessSettings(),
        spaRepository.getPublicServices(),
        spaRepository.getPublicPackages(),
        spaRepository.getPublicGallery(),
        spaRepository.getPublicTestimonials(),
      ]);
      setSettings(s);
      setServices(svc);
      setPackages(pkg);
      setGallery(gal);
      setTestimonials(test);
      initAnalytics(s);
    } catch (err) {
      console.error('Failed to load spa data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  return (
    <SpaDataContext.Provider
      value={{
        settings,
        services,
        packages,
        gallery,
        testimonials,
        loading,
        refreshPublicData,
      }}
    >
      {children}
    </SpaDataContext.Provider>
  );
}

export function useSpaData() {
  const ctx = useContext(SpaDataContext);
  if (!ctx) throw new Error('useSpaData must be used inside SpaDataProvider');
  return ctx;
}
