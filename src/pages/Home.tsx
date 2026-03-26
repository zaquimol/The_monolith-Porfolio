import React from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import img_home_0 from '../assets/img/img_6d4b8be333.webp';
import img_home_1 from '../assets/img/img_5a9d7fe20c.webp';
import img_home_2 from '../assets/img/img_f26e8d77aa.webp';
import img_home_3 from '../assets/img/img_7f796bf8ee.webp';
import img_home_4 from '../assets/img/img_ec582d63bf.webp';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div>
      {/* Section 1: Banner Animado */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-on-surface/20 z-10"></div>
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          alt="Modern architectural building facade" 
          className="absolute inset-0 w-full h-full object-cover" 
          src={img_home_0} 
        />
        <div className="relative z-20 text-center px-4">
          <p className="font-headline font-light text-white text-xs tracking-[0.4em] uppercase mb-4">{t('home.hero.tag')}</p>
          <h1 className="font-headline font-light text-white text-5xl md:text-8xl tracking-[0.02em] leading-tight mb-8">
            {t('home.hero.title')}
          </h1>
          <Link to="/apartments" className="inline-block silk-matte text-white px-11 py-5 font-body font-bold text-sm tracking-widest uppercase">
            {t('home.hero.cta')}
          </Link>
        </div>
      </section>

      {/* Section 2: Fachada Destacada */}
      <section className="py-24 md:py-40 px-6 md:px-12 bg-surface">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-16 md:gap-24">
          <div className="order-2 md:order-1 max-w-xl">
            <span className="font-body font-bold text-[10px] tracking-[0.3em] text-primary uppercase mb-6 block">{t('home.architecture.tag')}</span>
            <h2 className="font-headline font-light text-4xl md:text-6xl text-on-surface leading-tight mb-8">
              {t('home.architecture.title')}
            </h2>
            <p className="font-body font-medium text-lg text-on-surface-variant leading-relaxed mb-10">
              {t('home.architecture.description')}
            </p>
            <Link to="/about" className="inline-block border border-outline-variant/30 px-11 py-5 font-body font-bold text-xs tracking-widest uppercase hover:bg-on-surface hover:text-white transition-all duration-500">
              {t('home.architecture.cta')}
            </Link>
          </div>
          <div className="order-1 md:order-2 aspect-square overflow-hidden">
            <img 
              alt="Architectural facade close up" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
              src={img_home_1} 
            />
          </div>
        </div>
      </section>

      {/* Section 3: Nocturno */}
      <section className="relative h-[819px] w-full flex items-end">
        <img 
          alt="Luxury building at night" 
          className="absolute inset-0 w-full h-full object-cover" 
          src={img_home_2} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent"></div>
        <div className="relative z-10 p-6 md:p-24 w-full">
          <div className="max-w-3xl">
            <h2 className="font-headline font-light text-4xl md:text-6xl text-white mb-6">{t('home.night.title')}</h2>
            <p className="font-body font-bold text-white/70 text-sm tracking-widest uppercase">{t('home.night.tag')}</p>
          </div>
        </div>
      </section>

      {/* Section 4: Carousel Banner (Static for now) */}
      <section className="py-24 bg-surface-container-low">
        <div className="px-6 md:px-12 mb-12 flex justify-between items-end">
          <h3 className="font-headline font-light text-3xl md:text-5xl text-on-surface">{t('home.curated.title')}</h3>
          <div className="flex gap-4">
            <button className="p-4 border border-outline-variant/20 hover:bg-primary hover:text-white transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="p-4 border border-outline-variant/20 hover:bg-primary hover:text-white transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        <div className="flex overflow-hidden">
          <div className="min-w-full aspect-[16/9] px-6 md:px-12 relative">
            <img 
              alt="Luxury terrace view" 
              className="w-full h-full object-cover" 
              src={img_home_3} 
            />
            <div className="absolute bottom-12 left-20 bg-surface/90 backdrop-blur px-10 py-8 max-w-md">
              <h4 className="font-headline font-light text-2xl mb-2">{t('home.curated.view')}</h4>
              <p className="font-body font-medium text-on-surface-variant text-sm">{t('home.curated.view_desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Apartamentos Pre-vía */}
      <section className="py-24 md:py-40 px-6 md:px-12 bg-surface">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <img 
              alt="Apartment interior" 
              className="w-full h-[600px] object-cover" 
              src={img_home_4} 
            />
          </div>
          <div className="md:col-span-5 md:pl-12">
            <h2 className="font-headline font-light text-4xl md:text-6xl text-on-surface mb-12">{t('home.interiors.title')}</h2>
            <ul className="space-y-8 mb-16">
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <div>
                  <p className="font-body font-bold text-on-surface text-lg">{t('home.interiors.marmol')}</p>
                  <p className="text-on-surface-variant text-sm">{t('home.interiors.marmol_desc')}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <div>
                  <p className="font-body font-bold text-on-surface text-lg">{t('home.interiors.domotica')}</p>
                  <p className="text-on-surface-variant text-sm">{t('home.interiors.domotica_desc')}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <div>
                  <p className="font-body font-bold text-on-surface text-lg">{t('home.interiors.altura')}</p>
                  <p className="text-on-surface-variant text-sm">{t('home.interiors.altura_desc')}</p>
                </div>
              </li>
            </ul>
            <Link to="/apartments" className="inline-block silk-matte text-white px-11 py-5 font-body font-bold text-xs tracking-widest uppercase w-full md:w-auto text-center">
              {t('home.interiors.cta')}
            </Link>
          </div>
        </div>
      </section>

      {/* Section 6: Tipologías (Grid) */}
      <section className="py-24 px-6 md:px-12 bg-surface-container-high">
        <h2 className="font-headline font-light text-3xl md:text-5xl text-center mb-20">{t('home.units.title')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
          {[
            { title: t('home.units.two_bed'), size: t('home.units.two_bed_size'), icon: 'bed' },
            { title: t('home.units.three_bed'), size: t('home.units.three_bed_size'), icon: 'home_work' },
            { title: t('home.units.duplex'), size: t('home.units.duplex_size'), icon: 'layers' },
            { title: t('home.units.penthouse'), size: t('home.units.penthouse_size'), icon: 'star' },
          ].map((type) => (
            <div key={type.title} className="bg-surface p-12 aspect-square flex flex-col justify-between group hover:bg-primary transition-colors duration-500">
              <span className="material-symbols-outlined text-4xl text-primary group-hover:text-white transition-colors">{type.icon}</span>
              <div>
                <h4 className="font-body font-bold text-xl mb-2 group-hover:text-white transition-colors">{type.title}</h4>
                <p className="font-body font-bold text-[10px] tracking-widest text-on-surface-variant uppercase group-hover:text-white/60 transition-colors">{type.size}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
