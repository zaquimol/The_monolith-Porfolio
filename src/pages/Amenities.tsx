import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import img_amenities_0 from '../assets/img/img_7f796bf8ee.webp';
import img_amenities_v2_0 from '../assets/img/img_017cb49faf.webp';
import img_amenities_v2_1 from '../assets/img/img_8b224c0fe1.webp';
import img_amenities_v2_2 from '../assets/img/img_c4ee2b9f4c.webp';
import img_amenities_v2_3 from '../assets/img/img_bdb1e8e79a.webp';
import img_amenities_v2_4 from '../assets/img/img_f176435563.webp';
import img_amenities_v2_5 from '../assets/img/img_a350626c6c.webp';
import img_amenities_v2_6 from '../assets/img/img_34a887d7df.webp';
import img_amenities_v2_7 from '../assets/img/img_25d64842b5.webp';

export default function Amenities() {
  const { t } = useTranslation();
  
  const amenities = [
    {
      title: t('amenities.pool'),
      img: img_amenities_v2_0,
      colSpan: 'md:col-span-7'
    },
    {
      title: t('amenities.quincho'),
      img: img_amenities_v2_7,
      colSpan: 'md:col-span-4 md:col-start-9 md:mt-24'
    },
    {
      title: t('amenities.yoga'),
      img: img_amenities_v2_3,
      colSpan: 'md:col-span-5'
    },
    {
      title: t('amenities.rooftop'),
      img: img_amenities_v2_1,
      colSpan: 'md:col-span-6 md:col-start-7 md:-mt-12'
    },
    {
      title: t('amenities.gym'),
      img: img_amenities_v2_4,
      colSpan: 'md:col-span-4'
    },
    {
      title: t('amenities.events'),
      img: img_amenities_v2_6,
      colSpan: 'md:col-span-7 md:col-start-6 md:mt-24'
    },
    {
      title: t('amenities.garden'),
      img: img_amenities_v2_2,
      colSpan: 'md:col-span-6'
    },
    {
      title: t('amenities.kids'),
      img: img_amenities_v2_5,
      colSpan: 'md:col-span-5 md:col-start-8'
    }
  ];

  return (
    <div className="bg-surface text-on-surface font-body">
      {/* Section 1: Hero Banner */}
      <section className="relative w-full aspect-video flex items-end pb-24 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="The Monolith Lobby Experience" 
            className="w-full h-full object-cover" 
            src={img_amenities_0} 
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <div className="relative z-10 px-6 md:px-12 w-full">
          <div className="max-w-4xl text-left">
            <p className="text-white font-body font-bold text-xs uppercase tracking-[0.4em] mb-4">{t('amenities.hero_tag')}</p>
            <h1 className="text-white font-headline font-light text-5xl md:text-8xl tracking-[0.02em] leading-tight">
              {t('amenities.hero_title')}
            </h1>
          </div>
        </div>
      </section>

      {/* Section 2: Amenities Gallery */}
      <section className="py-32 px-6 md:px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-y-32">
            {amenities.map((amenity, index) => (
              <div key={index} className={`${amenity.colSpan} group cursor-pointer`}>
                <div className="overflow-hidden bg-surface-container-low transition-colors duration-400 hover:bg-surface-container-high">
                  <img 
                    alt={amenity.title} 
                    className="w-full h-full object-cover" 
                    src={amenity.img} 
                  />
                  <div className="p-8">
                    <h3 className="text-2xl font-bold font-label uppercase tracking-tighter text-on-surface">{amenity.title}</h3>
                    <div className="mt-4 h-[1px] w-12 bg-primary group-hover:w-full transition-all duration-500"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Agendar Visita (Consistent CTA) */}
      <section className="bg-surface-container-low py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-light font-headline tracking-tighter text-on-surface mb-8">{t('amenities.cta_title')}</h2>
          <p className="text-lg font-medium font-body text-secondary mb-12 leading-relaxed">{t('amenities.cta_desc')}</p>
          <Link className="silk-matte px-12 py-5 text-white font-bold text-sm tracking-[0.2em] uppercase transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/10 inline-block" to="/contact#contact-form">{t('amenities.cta_button')}</Link>
        </div>
      </section>
    </div>
  );
}
