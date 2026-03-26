import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import img_apartments_0 from '../assets/img/img_ec582d63bf.webp';
import img_apartments_1 from '../assets/img/img_8889df1a45.webp';
import img_apartments_2 from '../assets/img/img_f39491103a.webp';
import img_apartments_3 from '../assets/img/img_972e2c9148.webp';
import img_apartments_4 from '../assets/img/img_eb2a56a6a0.webp';

export default function Apartments() {
  const { t } = useTranslation();

  return (
    <div className="bg-surface text-on-surface font-body">
      {/* Hero Banner (16:9) */}
      <header className="relative w-full aspect-video flex items-end pb-32 overflow-hidden">
          <img 
            alt="Luxurious Modern Apartment Interior" 
            className="w-full h-full object-cover" 
            src={img_apartments_0} 
          />
          <div className="absolute inset-0 bg-on-surface/20 flex flex-col justify-end p-20 z-10">
            <span className="text-white text-xs font-bold tracking-[0.3em] uppercase mb-4 font-label">{t('apartments.hero.tag')}</span>
            <h1 className="text-white text-6xl md:text-8xl font-headline font-light tracking-[0.02em] max-w-4xl">
              {t('apartments.hero.title')}
            </h1>
          </div>
      </header>

      {/* Catálogo de Planos */}
      <section className="py-32 px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-2 block font-label">{t('apartments.catalog.tag')}</span>
            <h2 className="text-5xl font-headline font-light tracking-tight text-on-surface">{t('apartments.catalog.title')}</h2>
          </div>
          
          {/* Bento-style Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            {/* Dos dormitorios */}
            <div className="md:col-span-7 group cursor-pointer">
              <div className="bg-surface-container-low p-12 transition-colors duration-400 hover:bg-surface-container-high">
                <div className="mb-8 overflow-hidden aspect-square">
                  <img 
                    alt="Floor plan for two bedroom unit" 
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" 
                    src={img_apartments_1} 
                  />
                </div>
                <h3 className="text-2xl font-headline font-light mb-2">{t('apartments.catalog.two_bed')}</h3>
                <p className="font-body font-bold text-sm tracking-tight text-on-surface-variant uppercase">{t('apartments.catalog.two_bed_desc')}</p>
              </div>
            </div>

            {/* Tres dormitorios */}
            <div className="md:col-span-5 group cursor-pointer md:mt-12">
              <div className="bg-surface-container-highest p-12 transition-colors duration-400 hover:bg-surface-container-high">
                <div className="aspect-square mb-8 overflow-hidden">
                  <img 
                    alt="Floor plan for three bedroom unit" 
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" 
                    src={img_apartments_2} 
                  />
                </div>
                <h3 className="text-2xl font-headline font-light mb-2">{t('apartments.catalog.three_bed')}</h3>
                <p className="font-body font-bold text-sm tracking-tight text-on-surface-variant uppercase">{t('apartments.catalog.three_bed_desc')}</p>
              </div>
            </div>

            {/* Penthouse */}
            <div className="md:col-span-5 group cursor-pointer">
              <div className="bg-surface-container-highest p-12 transition-colors duration-400 hover:bg-surface-container-high">
                <div className="aspect-square mb-8 overflow-hidden">
                  <img 
                    alt="Penthouse floor plan" 
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" 
                    src={img_apartments_3} 
                  />
                </div>
                <h3 className="text-2xl font-headline font-light mb-2">{t('apartments.catalog.penthouse')}</h3>
                <p className="font-body font-bold text-sm tracking-tight text-on-surface-variant uppercase">{t('apartments.catalog.penthouse_desc')}</p>
              </div>
            </div>

            {/* Dúplex */}
            <div className="md:col-span-7 group cursor-pointer md:-mt-12">
              <div className="bg-surface-container-low p-12 transition-colors duration-400 hover:bg-surface-container-high">
                <div className="mb-8 overflow-hidden aspect-square">
                  <img 
                    alt="Duplex floor plan" 
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" 
                    src={img_apartments_4} 
                  />
                </div>
                <h3 className="text-2xl font-headline font-light mb-2">{t('apartments.catalog.duplex')}</h3>
                <p className="font-body font-bold text-sm tracking-tight text-on-surface-variant uppercase">{t('apartments.catalog.duplex_desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agendar Visita CTA */}
      <section className="bg-surface-container-low py-32 px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-headline font-light mb-8 tracking-tight">{t('apartments.cta.title')}</h2>
          <p className="text-on-surface-variant font-body font-medium mb-12 text-lg leading-relaxed">
            {t('apartments.cta.description')}
          </p>
          <Link className="silk-matte text-white px-16 py-6 font-body font-bold text-xs tracking-widest uppercase shadow-lg shadow-primary/10 hover:opacity-90 transition-opacity inline-block" to="/contact#contact-form">
              {t('apartments.cta.button')}
            </Link>
        </div>
      </section>
    </div>
  );
}
