import React from 'react';
import { LanguageProvider, useLanguage } from './data/LanguageContext';
import { RouterProvider, useRouter } from './data/RouterContext';
import { ROUTES } from './data/siteConfig';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import WhyChooseUs from './components/WhyChooseUs';
import KhandeshiGuide from './components/KhandeshiGuide';
import Gallery from './components/Gallery';
import Feedback from './components/Feedback';
import FaqSection from './components/FaqSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AnnouncementModal from './components/AnnouncementModal';
import PageHeader from './components/PageHeader';
import PrivacyPolicy from './components/PrivacyPolicy';
import './styles/global.css';

const AppContent = () => {
  const { isMarathi, language } = useLanguage();
  const { currentPath } = useRouter();
  const langKey = language === 'en' ? 'en' : 'mr';
  const activeRoute = ROUTES[currentPath] || ROUTES['/'];

  const renderMainContent = () => {
    switch (currentPath) {
      case '/menu':
        return (
          <>
            <PageHeader
              badge={isMarathi ? 'अधिकृत मेनू व दरपत्रक' : 'Official Menu & Rate Card'}
              title={isMarathi ? 'चौधरी भरीत सेंटर मेनू आणि दर' : 'Chaudhari Bharit Center Menu & Prices'}
              subtitle={activeRoute.description[langKey]}
            />
            <Menu />
            <KhandeshiGuide />
          </>
        );
      case '/about':
        return (
          <>
            <PageHeader
              badge={isMarathi ? 'आमची ओळख' : 'Our Story & Standards'}
              title={isMarathi ? 'चौधरी भरीत सेंटर, किनगाव बद्दल' : 'About Chaudhari Bharit Center, Kingaon'}
              subtitle={activeRoute.description[langKey]}
            />
            <About />
            <WhyChooseUs />
          </>
        );
      case '/khandeshi-bharit':
        return (
          <>
            <PageHeader
              badge={isMarathi ? 'खान्देशी खाद्यसंस्कृती' : 'Culinary Heritage'}
              title={isMarathi ? 'खान्देशी भरीत म्हणजे काय? संपूर्ण माहिती' : 'What is Khandeshi Bharit? Complete Food Guide'}
              subtitle={activeRoute.description[langKey]}
            />
            <KhandeshiGuide isStandalone={true} />
            <FaqSection />
          </>
        );
      case '/gallery':
        return (
          <>
            <PageHeader
              badge={isMarathi ? 'प्रत्यक्ष छायाचित्रे व व्हिडिओ' : 'Photos & Cooking Videos'}
              title={isMarathi ? 'चौधरी भरीत सेंटर फोटो व व्हिडिओ गॅलरी' : 'Chaudhari Bharit Center Photo & Video Gallery'}
              subtitle={activeRoute.description[langKey]}
            />
            <Gallery />
          </>
        );
      case '/reviews':
        return (
          <>
            <PageHeader
              badge={isMarathi ? 'ग्राहक अनुभव' : 'Guest Experiences'}
              title={isMarathi ? 'ग्राहक अभिप्राय आणि व्हिडिओ प्रतिक्रिया' : 'Customer Reviews & Video Testimonials'}
              subtitle={activeRoute.description[langKey]}
            />
            <Feedback />
          </>
        );
      case '/faq':
        return (
          <>
            <PageHeader
              badge={isMarathi ? 'प्रश्न आणि उत्तरे' : 'Questions & Answers'}
              title={isMarathi ? 'चौधरी भरीत सेंटरबद्दल नेहमी विचारले जाणारे प्रश्न' : 'Frequently Asked Questions — Chaudhari Bharit Center'}
              subtitle={activeRoute.description[langKey]}
            />
            <FaqSection isStandalone={true} />
          </>
        );
      case '/contact':
        return (
          <>
            <PageHeader
              badge={isMarathi ? 'भेट द्या व ऑर्डर करा' : 'Visit & Contact'}
              title={isMarathi ? 'संपर्क, पत्ता आणि गुगल मॅप्स दिशा मार्ग' : 'Contact, Timings & Directions in Kingaon'}
              subtitle={activeRoute.description[langKey]}
            />
            <Contact />
          </>
        );
      case '/privacy-policy':
        return (
          <>
            <PageHeader
              badge={isMarathi ? 'गोपनीयता माहिती' : 'Website Transparency'}
              title={isMarathi ? 'गोपनीयता आणि ग्राहक अभिप्राय धोरण' : 'Privacy & Customer Feedback Policy'}
              subtitle={activeRoute.description[langKey]}
            />
            <PrivacyPolicy />
          </>
        );
      case '/':
      default:
        return (
          <>
            <Hero />
            <About />
            <Menu />
            <WhyChooseUs />
            <Gallery />
            <Feedback />
            <FaqSection />
            <Contact />
          </>
        );
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a href="#main-content" className="skip-to-content">
        {isMarathi ? 'मुख्य सामग्रीवर जा' : 'Skip to main content'}
      </a>

      {/* Starting Popup / Announcement Modal (Opens on client mount only) */}
      <AnnouncementModal />

      {/* Header & Navigation */}
      <Navbar />

      {/* Semantic Main Content Landmark */}
      <main id="main-content" tabIndex={-1} style={{ flex: '1 0 auto' }}>
        {renderMainContent()}
      </main>

      {/* Footer Landmark */}
      <Footer />
    </div>
  );
};

function RoutedApp({ initialPath = '/', initialLanguage = 'mr' }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <RoutedLanguageWrapper initialLanguage={initialLanguage} />
    </RouterProvider>
  );
}

const RoutedLanguageWrapper = ({ initialLanguage }) => {
  const { currentPath } = useRouter();
  return (
    <LanguageProvider initialLanguage={initialLanguage} currentPath={currentPath}>
      <AppContent />
    </LanguageProvider>
  );
};

function App({ initialPath = '/', initialLanguage = 'mr' }) {
  return <RoutedApp initialPath={initialPath} initialLanguage={initialLanguage} />;
}

export default App;
