// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      home: "Home",
      about: "About",
      products: "Products",
      gallery: "Gallery",
      payment: "Payment",
      feedback: "Feedback",
      enquiry: "Enquiry",
      welcome: "Welcome to Dnyanesh Ayurved va Panchakarma Kendra",
      tagline: "Your holistic wellness destination",
    },
  },
  mr: {
    translation: {
      home: "मुखपृष्ठ",
      about: "आमच्याबद्दल",
      products: "उत्पादने",
      gallery: "छायाचित्रे",
      payment: "पेमेंट",
      feedback: "प्रतिक्रिया",
      enquiry: "चौकशी",
      welcome: "ज्ञानेश आयुर्वेद व पंचकर्म केंद्रात आपले स्वागत आहे",
      tagline: "आपले सर्वांगीण आरोग्याचे ठिकाण",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
