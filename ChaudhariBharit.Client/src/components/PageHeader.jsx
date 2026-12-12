import React from 'react';
import { useLanguage } from '../data/LanguageContext';
import { useRouter } from '../data/RouterContext';
import { ROUTES } from '../data/siteConfig';
import './PageHeader.css';

export const PageHeader = ({ title, subtitle, badge }) => {
  const { language, isMarathi } = useLanguage();
  const { currentPath, navigate } = useRouter();
  const route = ROUTES[currentPath] || ROUTES['/'];
  const homeLabel = ROUTES['/'].label[language === 'en' ? 'en' : 'mr'];
  const currentLabel = route.label[language === 'en' ? 'en' : 'mr'];

  const handleLinkClick = (e, to) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <section className="inner-page-header" aria-label="Page Header">
      <div className="container">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <ol className="breadcrumb-list">
            <li className="breadcrumb-item">
              <a href="/" onClick={(e) => handleLinkClick(e, '/')} className="breadcrumb-link">
                {homeLabel}
              </a>
            </li>
            <li className="breadcrumb-separator" aria-hidden="true">/</li>
            <li className="breadcrumb-item breadcrumb-current" aria-current="page">
              {currentLabel}
            </li>
          </ol>
        </nav>

        {badge && <span className="section-badge">{badge}</span>}
        <h1 id="page-primary-heading" className="inner-page-title">
          {title}
        </h1>
        {subtitle && <p className="inner-page-subtitle">{subtitle}</p>}

        <div className="inner-page-quick-links" aria-label={isMarathi ? 'इतर विभाग' : 'Explore More Pages'}>
          <a href="/menu" onClick={(e) => handleLinkClick(e, '/menu')} className="quick-nav-chip">
            {isMarathi ? 'मेनू पहा' : 'Explore Our Menu'}
          </a>
          <a href="/khandeshi-bharit" onClick={(e) => handleLinkClick(e, '/khandeshi-bharit')} className="quick-nav-chip">
            {isMarathi ? 'खान्देशी भरीत माहिती' : 'What is Khandeshi Bharit?'}
          </a>
          <a href="/faq" onClick={(e) => handleLinkClick(e, '/faq')} className="quick-nav-chip">
            {isMarathi ? 'नेहमीचे प्रश्न (FAQ)' : 'Read FAQs'}
          </a>
          <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} className="quick-nav-chip">
            {isMarathi ? 'संपर्क आणि पत्ता' : 'Visit Our Restaurant'}
          </a>
        </div>
      </div>
    </section>
  );
};

export default PageHeader;
