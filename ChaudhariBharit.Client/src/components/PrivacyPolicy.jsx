import React from 'react';
import { useLanguage } from '../data/LanguageContext';
import { useRouter } from '../data/RouterContext';
import { LAST_MODIFIED_DATE } from '../data/siteConfig';
import './PrivacyPolicy.css';

export const PrivacyPolicy = () => {
  const { isMarathi } = useLanguage();
  const { navigate } = useRouter();

  const handleLink = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <section className="privacy-section" id="privacy-policy" aria-label="Privacy and Feedback Policy">
      <div className="container container-narrow">
        <div className="privacy-card">
          <h2 id="privacy-collection-heading" className="privacy-heading">
            {isMarathi ? '१. ग्राहक अभिप्राय आणि माहिती संकलन' : '1. Voluntary Customer Feedback'}
          </h2>
          <p className="privacy-text">
            {isMarathi
              ? 'चौधरी भरीत सेंटरच्या वेबसाइटवर आम्ही कोणतीही वैयक्तिक माहिती परस्पर गोळा करत नाही. ग्राहक स्वेच्छेने दिलेल्या Google Form द्वारे त्यांचा अभिप्राय, नाव आणि स्टार रेटिंग पाठवू शकतात. वेबसाइटवरील ग्राहक अभिप्राय विभागात केवळ ग्राहकांनी स्वेच्छेने शेअर केलेले अनुभव प्रदर्शित केले जातात.'
              : 'Chaudhari Bharit Center does not run user accounts or intrusive tracking cookies on this website. Customers may voluntarily share their dining experience, name, and rating using our linked Google Form. Published feedback in the Customer Reviews section reflects genuine voluntary submissions.'}
          </p>

          <h2 id="privacy-storage-heading" className="privacy-heading">
            {isMarathi ? '२. भाषा प्राधान्य (LocalStorage)' : '2. Language Preference Storage'}
          </h2>
          <p className="privacy-text">
            {isMarathi
              ? 'तुम्ही निवडलेली भाषा (मराठी किंवा English) लक्षात ठेवण्यासाठी तुमच्या ब्राउझरमध्ये केवळ एकच स्थानिक प्राधान्य की (chaudhari_bharit_lang) जतन केली जाते. ही माहिती कोणत्याही तृतीय-पक्ष जाहिरातीसाठी वापरली जात नाही.'
              : 'Our site stores a single functional preference key (chaudhari_bharit_lang) in your browser localStorage solely to remember your Marathi or English language choice across visits.'}
          </p>

          <h2 id="privacy-external-heading" className="privacy-heading">
            {isMarathi ? '३. बाह्य सेवा आणि संपर्क' : '3. External Links & Direct Contact'}
          </h2>
          <p className="privacy-text">
            {isMarathi
              ? 'या वेबसाइटवर Google Maps दिशा मार्ग, WhatsApp संपर्क, Instagram (@chaudhari_bharit_center) आणि Google Forms चे दुवे दिलेले आहेत. अभिप्राय दुरुस्ती किंवा काढून टाकण्याच्या विनंतीसाठी तुम्ही सचिन चौधरी (+91 9403576310) किंवा सुधिर चौधरी (+91 9545331352) यांच्याशी संपर्क साधू शकता.'
              : 'Links to Google Maps directions, WhatsApp inquiry, Instagram (@chaudhari_bharit_center), and Google Forms direct you to those respective services. If you would like a published review updated or removed, please contact Sachin Chaudhari (+91 9403576310) or Sudhir Chaudhari (+91 9545331352).'}
          </p>

          <p className="privacy-updated">
            {isMarathi ? 'शेवटचे अद्यतन:' : 'Last updated:'}{' '}
            <time dateTime={LAST_MODIFIED_DATE}>{LAST_MODIFIED_DATE}</time>
          </p>

          <div className="privacy-actions">
            <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="btn btn-primary btn-sm">
              {isMarathi ? 'संपर्क माहिती पहा' : 'Contact Us'}
            </a>
            <a href="/reviews" onClick={(e) => handleLink(e, '/reviews')} className="btn btn-outline btn-sm">
              {isMarathi ? 'ग्राहक अभिप्राय पहा' : 'View Customer Reviews'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
