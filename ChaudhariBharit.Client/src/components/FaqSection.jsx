import React, { useState } from 'react';
import { useLanguage } from '../data/LanguageContext';
import { FAQ_ITEMS } from '../data/siteConfig';
import './FaqSection.css';

export const FaqSection = ({ isStandalone = false }) => {
  const { language, isMarathi } = useLanguage();
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);
  const langKey = language === 'en' ? 'en' : 'mr';

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className={`faq-section ${isStandalone ? 'is-standalone' : ''}`}
      id="faq"
      aria-label={isMarathi ? 'नेहमी विचारले जाणारे प्रश्न' : 'Frequently Asked Questions'}
    >
      <div className="container container-narrow">
        <div className="section-header">
          <span className="section-badge">
            {isMarathi ? 'ग्राहकांचे प्रश्न व उत्तरे' : 'Questions & Answers'}
          </span>
          <h2 id="faq-heading" className="section-title">
            {isMarathi
              ? 'नेहमी विचारले जाणारे प्रश्न'
              : 'Frequently Asked Questions'}
          </h2>
          <p className="section-subtitle">
            {isMarathi
              ? 'खान्देशी भरीत, थाली, पार्सल सुविधा आणि पारंपरिक पदार्थांबद्दल महत्त्वाची माहिती.'
              : 'Quick answers about Khandeshi Bharit, thali options, parcel service, and pure vegetarian dishes.'}
          </p>
        </div>

        <dl className="faq-accordion-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id} className={`faq-accordion-item ${isOpen ? 'is-open' : ''}`}>
                <dt className="faq-question-term">
                  <button
                    type="button"
                    className="faq-accordion-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <h3 id={item.id} className="faq-question">
                      {item.question[langKey]}
                    </h3>
                    <span className="faq-chevron" aria-hidden="true">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </button>
                </dt>
                <dd
                  id={panelId}
                  className={`faq-accordion-panel ${isOpen ? 'is-open' : ''}`}
                >
                  <div className="faq-accordion-inner">
                    <p className="faq-answer">{item.answer[langKey]}</p>
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
};

export default FaqSection;
