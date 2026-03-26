import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.amenities'), path: '/amenities' },
    { name: t('nav.features'), path: '/features' },
    { name: t('nav.apartments'), path: '/apartments' },
    { name: t('nav.tour'), path: 'https://software-tour-virtual-externo.com' }, // TODO: Sustituir por el enlace a la página de software externa
    { name: t('nav.contact'), path: '/contact' },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const heroBannerPaths = ['/', '/about', '/features', '/contact', '/amenities', '/apartments'];
  const hasHeroBanner = heroBannerPaths.includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      // Show WhatsApp button after scrolling 400px (roughly past the hero banner)
      if (window.scrollY > 400) {
        setShowWhatsApp(true);
      } else {
        setShowWhatsApp(false);
      }

      // Handle Navbar background
      if (window.scrollY > 50 || !hasHeroBanner) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    // Initial check
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasHeroBanner]);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* TopNavBar */}
      <nav className={`fixed top-0 w-full flex justify-between items-center px-6 md:px-12 py-6 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-surface/80 glass-nav shadow-sm' 
          : 'bg-transparent'
      }`}>
        <Link to="/" className={`text-2xl font-light tracking-widest transition-colors duration-500 ${
          isScrolled ? 'text-on-surface' : 'text-white'
        }`}>THE MONOLITH</Link>
        
        {/* Desktop Links - Using lg: breakpoint for better fit */}
        <div className="hidden lg:flex gap-8 items-center">
          {navLinks.map((link) => {
            const isExternal = link.path.startsWith('http');
            const linkProps = isExternal 
              ? { href: link.path, target: "_blank", rel: "noopener noreferrer" }
              : { to: link.path };
            const Component = isExternal ? 'a' : Link;

            return (
              <Component
                key={link.path}
                {...linkProps as any}
                className={`${
                  location.pathname === link.path
                    ? 'text-primary border-b border-primary pb-1'
                    : isScrolled 
                      ? 'text-on-surface/60 hover:text-primary' 
                      : 'text-white/80 hover:text-white'
                } transition-all duration-500 font-body font-bold text-sm tracking-tight uppercase cursor-pointer`}
              >
                {link.name}
              </Component>
            );
          })}
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-2">
            <button 
              onClick={() => changeLanguage('es')}
              className={`${
                i18n.language.startsWith('es') 
                  ? 'text-primary' 
                  : isScrolled ? 'text-on-surface/60' : 'text-white/60'
              } font-body font-bold text-xs tracking-tight uppercase hover:text-primary transition-colors duration-500`}
            >
              ES
            </button>
            <span className={`transition-colors duration-500 ${isScrolled ? 'text-on-surface/20' : 'text-white/20'}`}>/</span>
            <button 
              onClick={() => changeLanguage('en')}
              className={`${
                i18n.language.startsWith('en') 
                  ? 'text-primary' 
                  : isScrolled ? 'text-on-surface/60' : 'text-white/60'
              } font-body font-bold text-xs tracking-tight uppercase hover:text-primary transition-colors duration-500`}
            >
              EN
            </button>
          </div>
          <Link to="/contact#contact-form" className="hidden lg:block silk-matte text-white px-8 py-3 font-body font-bold text-xs tracking-widest uppercase">
            {t('nav.contact')}
          </Link>
          
          {/* Hamburger Icon for Mobile/Tablet */}
          <button 
            onClick={toggleMenu}
            className={`lg:hidden p-2 focus:outline-none transition-colors duration-500 ${
              isScrolled ? 'text-on-surface' : 'text-white'
            }`}
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined text-3xl">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
              className="fixed inset-0 bg-on-surface/40 z-[60] lg:hidden backdrop-blur-sm"
            />
            
            {/* Sidebar */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-surface z-[70] lg:hidden shadow-2xl flex flex-col p-12"
            >
              <div className="flex justify-between items-center mb-16">
                <span className="text-xl font-light tracking-widest text-on-surface uppercase">{t('nav.menu')}</span>
                <button onClick={toggleMenu} className="text-on-surface">
                  <span className="material-symbols-outlined text-3xl">close</span>
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {navLinks.map((link) => {
                  const isExternal = link.path.startsWith('http');
                  const linkProps = isExternal 
                    ? { href: link.path, target: "_blank", rel: "noopener noreferrer" }
                    : { to: link.path };
                  const Component = isExternal ? 'a' : Link;

                  return (
                    <Component
                      key={link.path}
                      {...linkProps as any}
                      className={`${
                        location.pathname === link.path
                          ? 'text-primary'
                          : 'text-on-surface/60 hover:text-primary'
                      } transition-colors duration-400 font-headline font-light text-3xl tracking-tight`}
                    >
                      {link.name}
                    </Component>
                  );
                })}
              </div>

              <div className="mt-auto pt-12 border-t border-outline-variant/10">
                <p className="font-body font-bold text-[10px] tracking-widest uppercase text-primary mb-4">{t('nav.inquiries')}</p>
                <a href="mailto:info@themonolith.com" className="font-body font-bold text-lg text-on-surface">info@themonolith.com</a>
                <div className="flex gap-6 mt-8">
                  <button 
                    onClick={() => changeLanguage('es')}
                    className={`${i18n.language.startsWith('es') ? 'text-primary' : 'text-on-surface/60'} font-body font-bold text-xs tracking-tight uppercase`}
                  >
                    ES
                  </button>
                  <button 
                    onClick={() => changeLanguage('en')}
                    className={`${i18n.language.startsWith('en') ? 'text-primary' : 'text-on-surface/60'} font-body font-bold text-xs tracking-tight uppercase`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer - Consistent across all pages */}
      <footer className="w-full px-6 md:px-12 py-20 bg-surface-container-low grid grid-cols-1 md:grid-cols-3 gap-12 items-start border-t border-outline-variant/10">
        <div>
          <div className="text-lg font-light tracking-[0.3em] text-on-surface mb-8 uppercase">THE MONOLITH</div>
          <p className="font-body font-bold text-[10px] tracking-tighter uppercase text-primary mb-2">{t('footer.office')}</p>
          <p className="font-body font-medium text-xs text-on-surface-variant">Av. Principal 1234, Ciudad Luxury</p>
        </div>
        <div className="flex flex-col gap-4">
          <p className="font-body font-bold text-[10px] tracking-tighter uppercase text-primary mb-2">{t('footer.connect')}</p>
          <a className="font-body text-xs tracking-tighter uppercase font-bold text-on-surface/50 hover:underline decoration-1 underline-offset-4" href="#">Facebook</a>
          <a className="font-body text-xs tracking-tighter uppercase font-bold text-on-surface/50 hover:underline decoration-1 underline-offset-4" href="#">Instagram</a>
        </div>
        <div className="flex flex-col gap-4">
          <p className="font-body font-bold text-[10px] tracking-tighter uppercase text-primary mb-2">{t('footer.legal')}</p>
          <a className="font-body text-xs tracking-tighter uppercase font-bold text-on-surface/50 hover:underline decoration-1 underline-offset-4" href="#">{t('footer.privacy')}</a>
          <a className="font-body text-xs tracking-tighter uppercase font-bold text-on-surface/50 hover:underline decoration-1 underline-offset-4" href="#">{t('footer.terms')}</a>
          <p className="mt-8 font-body text-[10px] tracking-tighter uppercase font-bold text-on-surface/30">{t('footer.rights')}</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button - Circular and scroll-triggered */}
      <AnimatePresence>
        {showWhatsApp && (
          <motion.a 
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform" 
            href="https://wa.me/#" 
            target="_blank"
            rel="noreferrer"
          >
            <svg className="bi bi-whatsapp" fill="currentColor" height="32" viewBox="0 0 16 16" width="32" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93a7.898 7.898 0 0 0-2.327-5.507zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"></path>
            </svg>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
