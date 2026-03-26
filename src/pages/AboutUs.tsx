import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import img_aboutus_0 from '../assets/img/img_1954b56ded.webp';
import img_aboutus_1 from '../assets/img/img_5a9d7fe20c.webp';

export default function AboutUs() {
  const { t } = useTranslation();

  return (
    <div className="font-body selection:bg-primary-container selection:text-on-primary-container">
      {/* Hero Banner (16:9) */}
      <header className="relative w-full aspect-video flex items-end pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Architectural facade of a monolith building" 
            className="w-full h-full object-cover" 
            src={img_aboutus_0} 
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <div className="relative z-10 px-12 md:px-24 w-full">
          <div className="max-w-4xl text-left">
            <p className="text-white font-body font-bold text-xs uppercase tracking-[0.4em] mb-4">{t('about.hero.tag')}</p>
            <h1 className="text-white font-headline font-light text-6xl md:text-8xl tracking-[0.02em] leading-tight">
              {t('about.hero.title')}
            </h1>
          </div>
        </div>
      </header>

      {/* Editorial Content Section */}
      <section className="py-32 px-12 md:px-24 bg-surface grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5 flex flex-col justify-center">
          <h2 className="font-headline font-light text-4xl mb-8 text-primary">{t('about.architecture.title')}</h2>
          <p className="font-body text-lg leading-relaxed text-on-surface-variant mb-6">
            {t('about.architecture.description')}
          </p>
          <p className="font-body font-bold text-sm leading-relaxed text-on-surface">
            {t('about.architecture.detail')}
          </p>
        </div>
        <div className="md:col-span-6 md:col-start-7 relative">
          <div className="aspect-[4/5] overflow-hidden">
            <img 
              alt="The Monolith Daytime Facade" 
              className="w-full h-full object-cover transition-all duration-700" 
              src={img_aboutus_1} 
            />
          </div>
          {/* Floating Decorative Element */}
          <div className="absolute -bottom-8 -left-8 bg-surface-container-highest p-12 hidden lg:block">
            <span className="font-headline font-light text-5xl text-primary">{t('about.architecture.feature_num')}</span>
            <p className="font-body font-bold text-xs uppercase mt-4 tracking-widest">{t('about.architecture.feature_label')}</p>
          </div>
        </div>
      </section>

      {/* Ubicación Section */}
      <section className="bg-surface-container-low py-32 px-12 md:px-24">
        <div className="mb-20 max-w-2xl">
          <h2 className="font-headline font-light text-4xl mb-6 text-primary">{t('about.location.title')}</h2>
          <p className="font-body text-on-surface-variant">{t('about.location.description')}</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch">
          <div className="lg:col-span-2 aspect-video bg-surface-variant overflow-hidden shadow-lg">
            {/* Interactive Map Embed */}
            <iframe 
              allowFullScreen={true} 
              height="100%" 
              loading="lazy" 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.661706680413!2d-99.1712!3d19.4326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI1JzU3LjQiTiA5OcKwMTAnMTYuMyJX!5e0!3m2!1sen!2smx!4v1625000000000!5m2!1sen!2smx" 
              style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.8)' }} 
              width="100%"
            >
            </iframe>
          </div>
          <div className="flex flex-col justify-between py-8">
            <div className="space-y-12">
              <div>
                <span className="material-symbols-outlined text-primary mb-2">park</span>
                <h4 className="font-body font-bold text-sm uppercase tracking-widest mb-2">{t('about.location.park')}</h4>
                <p className="text-xs text-on-surface-variant">{t('about.location.park_desc')}</p>
              </div>
              <div>
                <span className="material-symbols-outlined text-primary mb-2">restaurant</span>
                <h4 className="font-body font-bold text-sm uppercase tracking-widest mb-2">{t('about.location.gastronomy')}</h4>
                <p className="text-xs text-on-surface-variant">{t('about.location.gastronomy_desc')}</p>
              </div>
              <div>
                <span className="material-symbols-outlined text-primary mb-2">museum</span>
                <h4 className="font-body font-bold text-sm uppercase tracking-widest mb-2">{t('about.location.culture')}</h4>
                <p className="text-xs text-on-surface-variant">{t('about.location.culture_desc')}</p>
              </div>
            </div>
            <button className="mt-12 text-on-surface border-b border-outline-variant/30 py-4 font-body font-bold text-xs uppercase tracking-widest flex items-center justify-between hover:border-primary transition-colors">
              {t('about.location.map_button')}
              <span className="material-symbols-outlined text-sm">arrow_outward</span>
            </button>
          </div>
        </div>
      </section>

      {/* Agendar Visita CTA */}
      <section className="py-40 bg-surface flex flex-col items-center text-center px-12">
        <h2 className="font-headline font-light text-5xl md:text-7xl mb-12 max-w-4xl tracking-tight">
          {t('about.cta.title')}
        </h2>
        <Link className="silk-matte text-white px-12 py-5 font-body font-bold text-sm uppercase tracking-[0.2em] transition-all hover:scale-105" to="/contact#contact-form">
          {t('about.cta.button')}
        </Link>
      </section>
    </div>
  );
}
