import React from 'react';
import { useLanguage } from '../data/LanguageContext';
import { useRouter } from '../data/RouterContext';
import './KhandeshiGuide.css';

export const KhandeshiGuide = ({ isStandalone = false }) => {
  const { isMarathi } = useLanguage();
  const { navigate } = useRouter();

  const handleLink = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const thaliComparison = isMarathi
    ? [
        {
          feature: 'मुख्य भाकरी / पुरी',
          bhakriThali: 'गरमागरम चुलीवरची कळण्याची भाकरी',
          puriThali: 'खमंग, खुसखुशीत सोनेरी पुरी',
          parcelOption: 'भरीत आणि कढी वेगवेगळ्या पॅकिंगमध्ये'
        },
        {
          feature: 'मुख्य पदार्थ',
          bhakriThali: 'चुलीवर भाजलेले अस्सल वांग्याचे भरीत',
          puriThali: 'चुलीवर भाजलेले अस्सल वांग्याचे भरीत',
          parcelOption: '२५० ग्रॅम / ५०० ग्रॅम / १ किलो ताजे भरीत'
        },
        {
          feature: 'सोबतचे पदार्थ',
          bhakriThali: 'ताकाची कढी, झणझणीत ठेचा आणि कांदा',
          puriThali: 'चवदार कढी, ठेचा आणि तोंडी लावणं',
          parcelOption: '५०० मिली ताकाची कढी किंवा कोकम कढी (₹४०)'
        },
        {
          feature: 'जेवणाचा प्रकार',
          bhakriThali: 'अनलिमिटेड रेस्टॉरंट थाली',
          puriThali: 'अनलिमिटेड रेस्टॉरंट थाली',
          parcelOption: 'घरगुती प्रवास व कुटुंबासाठी पार्सल / टेकअवे'
        },
        {
          feature: 'किंमत (दर)',
          bhakriThali: '₹१५०',
          puriThali: '₹१७०',
          parcelOption: '₹६५ (२५० ग्रॅम) | ₹१२५ (५०० ग्रॅम) | ₹२५० (१ किलो)'
        }
      ]
    : [
        {
          feature: 'Bread / Staple',
          bhakriThali: 'Hot rustic woodfire-cooked Kalnyachi Bhakri',
          puriThali: 'Golden crispy freshly fried Puris',
          parcelOption: 'Packed fresh for home dining & travel'
        },
        {
          feature: 'Main Dish',
          bhakriThali: 'Woodfire-roasted Khandeshi Baingan Bharit',
          puriThali: 'Woodfire-roasted Khandeshi Baingan Bharit',
          parcelOption: 'Woodfire Bharit (250 g / 500 g / 1 kg)'
        },
        {
          feature: 'Accompaniments',
          bhakriThali: 'Spiced Buttermilk Kadhi, Thecha & Onion',
          puriThali: 'Flavorful Kadhi, Thecha & traditional sides',
          parcelOption: '500 ml Buttermilk or Kokum Kadhi (₹40)'
        },
        {
          feature: 'Serving Style',
          bhakriThali: 'Unlimited Dine-in Thali',
          puriThali: 'Unlimited Dine-in Thali',
          parcelOption: 'Takeaway / Parcel by Weight'
        },
        {
          feature: 'Price',
          bhakriThali: '₹150',
          puriThali: '₹170',
          parcelOption: '₹65 (250 g) | ₹125 (500 g) | ₹250 (1 kg)'
        }
      ];

  return (
    <section
      className={`khandeshi-guide-section ${isStandalone ? 'is-standalone' : ''}`}
      id="khandeshi-guide"
      aria-label={isMarathi ? 'खान्देशी भरीत आणि खाद्यसंस्कृती माहिती' : 'Khandeshi Bharit & Food Culture Guide'}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-badge section-badge-green">
            {isMarathi ? 'खान्देशी खाद्यसंस्कृती मार्गदर्शक' : 'Regional Culinary Guide'}
          </span>
          <h2 id="khandeshi-guide-heading" className="section-title">
            {isMarathi
              ? 'खान्देशी भरीत आणि पारंपरिक जेवणाची ओळख'
              : 'Understanding Authentic Khandeshi Bharit & Traditional Thalis'}
          </h2>
          <p className="section-subtitle">
            {isMarathi
              ? 'किनगाव आणि जळगाव परिसरातील अस्सल चुलीवरच्या भरीताची वैशिष्ट्ये, पाकपद्धती आणि थाली पर्याय.'
              : 'Facts about traditional woodfire brinjal roasting, regional Khandeshi ingredients, and dining options at Chaudhari Bharit Center, Kingaon.'}
          </p>
        </div>

        <div className="guide-cards-grid">
          <article className="guide-info-card">
            <h3 id="what-is-khandeshi-bharit" className="guide-card-title">
              {isMarathi ? 'खान्देशी भरीत म्हणजे काय?' : 'What is Khandeshi Bharit?'}
            </h3>
            <p id="khandeshi-guide-definition" className="guide-card-text">
              {isMarathi
                ? 'खान्देशी भरीत म्हणजे महाराष्ट्रातील जळगाव आणि खानदेश भागातील एक पारंपरिक शाकाहारी पदार्थ आहे, जो थेट धगधगत्या चुलीवर भाजलेल्या मोठ्या वांग्यांपासून तयार केला जातो. चुलीवर वांगी भाजल्यामुळे भरीताला नैसर्गिक धुरकट चव येते आणि लसूण, हिरव्या मिरच्या, पातीचा कांदा व शेंगदाण्यांच्या फोडणीमुळे त्याची चव खुलते.'
                : 'Khandeshi Bharit is a traditional vegetarian brinjal mash originating from the Khandesh region of Maharashtra, especially Jalgaon district. Fresh green eggplants are roasted directly over woodfire embers to achieve a distinct smoky flavour, then mashed with roasted peanuts, green chillies, garlic, spring onions, and fresh coriander.'}
            </p>
          </article>

          <article className="guide-info-card">
            <h3 id="khandesh-food-culture" className="guide-card-title">
              {isMarathi ? 'खानदेशातील पारंपरिक खाद्यसंस्कृती' : 'Traditional Food Culture of the Khandesh Region'}
            </h3>
            <p className="guide-card-text">
              {isMarathi
                ? 'खानदेशातील जेवण हे साधे, पौष्टिक आणि घरगुती मसाल्यांच्या चवीसाठी ओळखले जाते. कळण्याची भाकरी (उडीद आणि ज्वारी-बाजरीच्या पीठापासून बनवलेली भाकरी), ताकाची पाचक कढी, कोकम कढी आणि झणझणीत शेव भाजी हे या परिसरातील प्रमुख पारंपरिक पदार्थ आहेत.'
                : 'Khandeshi cuisine balances earthy woodfire cooking with wholesome rural ingredients. Staple dishes include Kalnyachi Bhakri (traditional millet and black gram flatbread), refreshing Buttermilk and Kokum Kadhi, spicy tarri Shev Bhaji, and fresh green chilli thecha prepared using traditional homemade recipes.'}
            </p>
          </article>
        </div>

        {/* Comparison Table: Bharit Bhakri Thali vs Bharit Puri Thali vs By Weight Parcel */}
        <div className="guide-table-card">
          <div className="guide-table-header">
            <h3 id="thali-comparison-heading" className="guide-table-title">
              {isMarathi
                ? 'भरीत भाकरी थाली, भरीत पुरी थाली आणि भरीत पार्सल तुलना'
                : 'Comparison: Bharit Bhakri Thali vs. Bharit Puri Thali vs. Weight Parcel'}
            </h3>
            <p className="guide-table-subtitle">
              {isMarathi
                ? 'चौधरी भरीत सेंटर, किनगाव येथील सर्व प्रमुख पर्यायांची स्पष्ट तुलना:'
                : 'A direct breakdown of our two unlimited thali meals and takeaway parcel weights:'}
            </p>
          </div>

          <div className="guide-table-responsive">
            <table className="guide-comparison-table">
              <thead>
                <tr>
                  <th scope="col">{isMarathi ? 'तपशील' : 'Feature'}</th>
                  <th scope="col">{isMarathi ? 'भरीत भाकरी थाली' : 'Bharit Bhakri Thali'}</th>
                  <th scope="col">{isMarathi ? 'भरीत पुरी थाली' : 'Bharit Puri Thali'}</th>
                  <th scope="col">{isMarathi ? 'पार्सल (वजनानुसार)' : 'Parcel by Weight'}</th>
                </tr>
              </thead>
              <tbody>
                {thaliComparison.map((row, idx) => (
                  <tr key={idx}>
                    <th scope="row">{row.feature}</th>
                    <td>{row.bhakriThali}</td>
                    <td>{row.puriThali}</td>
                    <td>{row.parcelOption}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="guide-actions-bar">
            <a href="/menu" onClick={(e) => handleLink(e, '/menu')} className="btn btn-primary btn-sm">
              {isMarathi ? 'संपूर्ण मेनू आणि दर पहा →' : 'Explore Full Menu & Prices →'}
            </a>
            <a href="/faq" onClick={(e) => handleLink(e, '/faq')} className="btn btn-outline btn-sm">
              {isMarathi ? 'नेहमी विचारले जाणारे प्रश्न पहा' : 'View Frequently Asked Questions'}
            </a>
            <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="btn btn-outline-secondary btn-sm">
              {isMarathi ? 'पार्सलसाठी संपर्क साधा' : 'Contact for Takeaway Parcel'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KhandeshiGuide;
