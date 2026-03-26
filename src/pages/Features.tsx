import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import img_features_0 from '../assets/img/img_c4ee2b9f4c.webp';
import img_features_1 from '../assets/img/img_25d64842b5.webp';

export default function Features() {
  const { t } = useTranslation();

  return (
    <div className="font-body selection:bg-primary selection:text-white">
      <main>
        {/* Hero Banner (16:9) */}
        <section className="relative w-full aspect-video overflow-hidden flex items-end pb-24 md:pb-32">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Luxury rooftop terrace" 
              className="w-full h-full object-cover" 
              src={img_features_0} 
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          <div className="relative z-10 px-6 md:px-12 w-full">
            <div className="max-w-4xl text-left">
              <p className="text-white font-body font-bold text-xs uppercase tracking-[0.4em] mb-4">{t('features.editorial')}</p>
              <h1 className="text-white font-headline font-light text-5xl md:text-8xl tracking-[0.02em] leading-tight">
                {t('features.hero_title')}
              </h1>
            </div>
          </div>
        </section>

        {/* Key Features (Three Boxes) */}
        <section className="py-24 px-6 md:px-24 bg-surface flex flex-col gap-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {/* Box 1 */}
            <div className="p-12 bg-surface-container-low group hover:bg-surface-container-high transition-colors duration-400 flex flex-col gap-8 h-full">
              <span className="material-symbols-outlined text-primary text-4xl">shield_lock</span>
              <div className="flex flex-col gap-4">
                <h3 className="font-headline font-light text-3xl tracking-wide text-on-surface">{t('features.shield_title')}</h3>
                <p className="font-body font-medium text-on-surface-variant leading-relaxed">
                  {t('features.shield_desc')}
                </p>
              </div>
            </div>
            {/* Box 2 */}
            <div className="p-12 bg-surface-container-high group hover:bg-surface-container-highest transition-colors duration-400 flex flex-col gap-8 h-full">
              <span className="material-symbols-outlined text-primary text-4xl">directions_car</span>
              <div className="flex flex-col gap-4">
                <h3 className="font-headline font-light text-3xl tracking-wide text-on-surface">{t('features.car_title')}</h3>
                <p className="font-body font-medium text-on-surface-variant leading-relaxed">
                  {t('features.car_desc')}
                </p>
              </div>
            </div>
            {/* Box 3 */}
            <div className="p-12 bg-surface-container-highest group hover:bg-surface-container-low transition-colors duration-400 flex flex-col gap-8 h-full">
              <span className="material-symbols-outlined text-primary text-4xl">concierge</span>
              <div className="flex flex-col gap-4">
                <h3 className="font-headline font-light text-3xl tracking-wide text-on-surface">{t('features.concierge_title')}</h3>
                <p className="font-body font-medium text-on-surface-variant leading-relaxed">
                  {t('features.concierge_desc')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Equipamientos Section (Bento Style) */}
        <section className="py-32 px-6 md:px-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8">
              <h2 className="font-headline font-light text-4xl md:text-6xl text-on-surface">{t('features.equipments_title')}</h2>
              <span className="font-body font-bold text-[10px] tracking-widest text-primary border-b border-primary pb-2 uppercase">{t('features.tech_spec')}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-8">
              {/* Services Box */}
              <div className="md:col-span-2 md:row-span-1 p-10 bg-surface border border-outline-variant/15">
                <h4 className="font-body font-bold text-xs uppercase tracking-widest text-primary mb-6">{t('features.basic_services')}</h4>
                <ul className="flex flex-col gap-4 font-body text-on-surface font-medium">
                  <li className="flex justify-between items-center border-b border-outline-variant/10 pb-2">
                    <span>{t('features.electric')}</span>
                    <span className="text-on-surface-variant text-sm">{t('features.electric_desc')}</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-outline-variant/10 pb-2">
                    <span>{t('features.water')}</span>
                    <span className="text-on-surface-variant text-sm">{t('features.water_desc')}</span>
                  </li>
                </ul>
              </div>
              {/* Lifts Box */}
              <div className="p-10 bg-primary text-white flex flex-col justify-between">
                <span className="material-symbols-outlined text-4xl">elevator</span>
                <div>
                  <h4 className="font-headline font-light text-2xl mb-2">{t('features.lifts_title')}</h4>
                  <p className="font-body text-xs font-bold opacity-80 uppercase">{t('features.lifts_desc')}</p>
                </div>
              </div>
              {/* WiFi Box */}
              <div className="p-10 bg-surface border border-outline-variant/15 flex flex-col justify-between">
                <span className="material-symbols-outlined text-primary text-4xl">wifi</span>
                <div>
                  <h4 className="font-headline font-light text-2xl mb-2">{t('features.wifi_title')}</h4>
                  <p className="font-body text-xs font-bold text-on-surface-variant uppercase">{t('features.wifi_desc')}</p>
                </div>
              </div>
              {/* Common Areas (Large) */}
              <div className="md:col-span-4 p-12 bg-white flex flex-col md:flex-row gap-12 items-center">
                <div className="w-full md:w-1/2 aspect-video overflow-hidden">
                  <img 
                    alt="Common Area" 
                    className="w-full h-full object-cover" 
                    src={img_features_1} 
                  />
                </div>
                <div className="w-full md:w-1/2 flex flex-col gap-6">
                  <h4 className="font-body font-bold text-[10px] uppercase tracking-widest text-primary">{t('features.common_areas_tag')}</h4>
                  <p className="font-headline font-light text-3xl leading-snug text-on-surface">{t('features.common_areas_title')}</p>
                  <div className="grid grid-cols-2 gap-4 font-body text-sm font-bold text-on-surface">
                    <span className="flex items-center gap-2"><span className="w-2 h-2 bg-primary"></span> {t('features.sky_lounge')}</span>
                    <span className="flex items-center gap-2"><span className="w-2 h-2 bg-primary"></span> {t('features.gym_pro')}</span>
                    <span className="flex items-center gap-2"><span className="w-2 h-2 bg-primary"></span> {t('features.coworking')}</span>
                    <span className="flex items-center gap-2"><span className="w-2 h-2 bg-primary"></span> {t('features.wellness')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Agendar Visita CTA */}
        <section className="py-24 md:py-40 px-6 md:px-12 bg-surface">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-headline font-light text-4xl md:text-6xl text-on-surface mb-8">{t('features.cta_title')}</h2>
            <p className="font-body font-bold text-xs tracking-[0.3em] text-on-surface-variant uppercase mb-12">{t('features.cta_tag')}</p>
            <p className="font-body font-medium text-lg md:text-xl text-on-surface-variant leading-relaxed mb-16 max-w-2xl mx-auto">
              {t('features.cta_desc')}
            </p>
            <Link className="silk-matte text-white px-16 py-6 font-body font-bold text-xs tracking-widest uppercase shadow-lg shadow-primary/10 hover:opacity-90 transition-opacity inline-block" to="/contact#contact-form">
              {t('features.cta_button')}
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
