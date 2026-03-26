import React, { useEffect } from 'react';

import { useTranslation } from 'react-i18next';
import img_contact_0 from '../assets/img/img_f26e8d77aa.webp';

export default function Contact() {
  const { t } = useTranslation();
  useEffect(() => {
    if (window.location.hash === '#contact-form') {
      const element = document.getElementById('contact-form');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);


  return (
    <div className="font-body selection:bg-primary-container selection:text-on-primary-container">
      <main className="pt-0">
        {/* Hero Banner (16:9) */}
        <section className="relative w-full aspect-video overflow-hidden flex items-end pb-24 md:pb-32">
          <div className="absolute inset-0 z-0">
            <img 
              alt="The Monolith Night View" 
              className="w-full h-full object-cover brightness-75" 
              src={img_contact_0} 
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          <div className="relative z-10 px-6 md:px-12 w-full">
            <div className="max-w-4xl text-left">
              <span className="text-white/80 font-bold text-[10px] tracking-[0.4em] uppercase mb-4 font-body block">{t('contact.hero.tag')}</span>
              <h1 className="text-white text-6xl md:text-8xl font-headline font-light tracking-[0.02em] leading-none">{t('contact.hero.title')}</h1>
            </div>
          </div>
        </section>

        {/* Main Content Area: Form & Info */}
        <section id="contact-form" className="scroll-mt-24 max-w-[1400px] mx-auto px-6 md:px-12 py-24 md:py-32 flex flex-col md:flex-row gap-24 items-start">
          {/* Contact Form */}
          <div className="w-full md:w-3/5">
            <div className="mb-16">
              <h2 className="text-4xl font-headline font-light mb-6">{t('contact.form.title')}</h2>
              <p className="text-on-surface/70 font-body text-lg max-w-xl leading-relaxed">{t('contact.form.description')}</p>
            </div>
            <form className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="relative">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface mb-2 font-label">{t('contact.form.name')}</label>
                  <input className="w-full bg-transparent border-0 border-b border-outline-variant py-4 focus:ring-0 focus:border-primary transition-colors placeholder:text-on-surface/30 font-body font-bold" placeholder={t('contact.form.name_placeholder')} type="text" />
                </div>
                <div className="relative">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface mb-2 font-label">{t('contact.form.email')}</label>
                  <input className="w-full bg-transparent border-0 border-b border-outline-variant py-4 focus:ring-0 focus:border-primary transition-colors placeholder:text-on-surface/30 font-body font-bold" placeholder={t('contact.form.email_placeholder')} type="email" />
                </div>
              </div>
              <div className="relative">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface mb-2 font-label">{t('contact.form.phone')}</label>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant py-4 focus:ring-0 focus:border-primary transition-colors placeholder:text-on-surface/30 font-body font-bold" placeholder={t('contact.form.phone_placeholder')} type="tel" />
              </div>
              <div className="relative">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface mb-2 font-label">{t('contact.form.message')}</label>
                <textarea className="w-full bg-transparent border-0 border-b border-outline-variant py-4 focus:ring-0 focus:border-primary transition-colors placeholder:text-on-surface/30 font-body font-bold resize-none" placeholder={t('contact.form.message_placeholder')} rows={4}></textarea>
              </div>
              <div className="pt-6">
                <button className="silk-matte text-white px-12 py-5 font-bold text-sm uppercase tracking-[0.2em] w-full md:w-auto transition-all hover:brightness-110 shadow-lg shadow-primary/10" type="submit">
                  {t('contact.form.submit')}
                </button>
              </div>
            </form>
          </div>

          {/* Contact Information & Map Area */}
          <div className="w-full md:w-2/5 space-y-20">
            <div className="bg-surface-container-low p-12 relative">
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-surface-container-highest flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
              </div>
              <h3 className="font-headline font-light text-2xl mb-10 tracking-wide">{t('contact.info.title')}</h3>
              <div className="space-y-10">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary mt-1">mail</span>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-on-surface/50 font-label mb-1">{t('contact.info.email')}</span>
                    <a className="font-body font-bold text-lg hover:text-primary transition-colors" href="mailto:info@themonolith.com">info@themonolith.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary mt-1">call</span>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-on-surface/50 font-label mb-1">{t('contact.info.phone')}</span>
                    <p className="font-body font-bold text-lg">+1 (555) 234-8900</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary mt-1">pin_drop</span>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-on-surface/50 font-label mb-1">{t('contact.info.location')}</span>
                    <p className="font-body font-bold text-lg leading-snug">Av. de la Arquitectura 101,<br />Distrito de Lujo, Ciudad Real</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Redes Sociales Section */}
            <div className="pt-10">
              <h3 className="font-headline font-light text-xl mb-8 tracking-wide">{t('contact.info.follow')}</h3>
              <div className="flex gap-8">
                <a className="flex items-center gap-3 group" href="#">
                  <div className="w-12 h-12 border border-outline-variant/30 flex items-center justify-center group-hover:bg-on-surface group-hover:text-white transition-all duration-500">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"></path></svg>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest font-body">Facebook</span>
                </a>
                <a className="flex items-center gap-3 group" href="#">
                  <div className="w-12 h-12 border border-outline-variant/30 flex items-center justify-center group-hover:bg-on-surface group-hover:text-white transition-all duration-500">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"></path></svg>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest font-body">Instagram</span>
                </a>
              </div>
            </div>

            {/* Interactive Map Area */}
            <div className="w-full aspect-square bg-surface-variant overflow-hidden shadow-lg grayscale contrast-[1.2] opacity-80">
              <iframe 
                allowFullScreen={true} 
                height="100%" 
                loading="lazy" 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.661706680413!2d-99.1712!3d19.4326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI1JzU3LjQiTiA5OcKwMTAnMTYuMyJX!5e0!3m2!1sen!2smx!4v1625000000000!5m2!1sen!2smx" 
                style={{ border: 0 }} 
                width="100%"
              ></iframe>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
