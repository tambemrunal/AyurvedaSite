// src/components/Navbar.jsx
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const changeLang = (lng) => i18n.changeLanguage(lng);

  const navLinks = [
    { to: "/", label: t("home") },
    { to: "/about", label: t("about") },
    { to: "/products", label: t("products") },
    { to: "/gallery", label: t("gallery") },
    { to: "/payment", label: t("payment") },
    { to: "/feedback", label: t("feedback") },
    { to: "/enquiry", label: t("enquiry") }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-green-700 via-green-600 to-teal-600 text-white shadow-2xl sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo/Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <i className="fas fa-leaf text-green-700 text-2xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold leading-tight group-hover:text-green-100 transition-colors">
                ज्ञानेश आयुर्वेद
              </h1>
              <p className="text-xs text-green-100 opacity-90">Panchakarma Centre</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 relative overflow-hidden group ${
                  isActive(link.to)
                    ? "bg-white text-green-700 shadow-lg"
                    : "hover:bg-white/20"
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                {!isActive(link.to) && (
                  <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
                )}
              </Link>
            ))}
          </div>

          {/* Language Switcher & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            {/* Google Translate Widget */}
            <div id="google_translate_element" className="hidden md:block"></div>

            {/* Language Buttons */}
            <div className="flex gap-2 bg-white/20 rounded-lg p-1 backdrop-blur-sm">
              <button
                onClick={() => changeLang("en")}
                className={`px-4 py-2 rounded-md font-semibold transition-all duration-300 ${
                  i18n.language === "en"
                    ? "bg-white text-green-700 shadow-md"
                    : "text-white hover:bg-white/10"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => changeLang("mr")}
                className={`px-4 py-2 rounded-md font-semibold transition-all duration-300 ${
                  i18n.language === "mr"
                    ? "bg-white text-green-700 shadow-md"
                    : "text-white hover:bg-white/10"
                }`}
              >
                MR
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center bg-white/20 rounded-lg hover:bg-white/30 transition-colors duration-300"
            >
              <i className={`fas ${isMenuOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-96 pb-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-2 pt-2">
            {/* Google Translate for Mobile */}
            <div className="px-4 py-3 bg-white/10 rounded-lg">
              <div id="google_translate_element_mobile" className="md:hidden"></div>
            </div>
            
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={`px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  isActive(link.to)
                    ? "bg-white text-green-700 shadow-lg"
                    : "bg-white/10 hover:bg-white/20"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Bottom Border */}
      <div className="h-1 bg-gradient-to-r from-green-400 via-teal-400 to-green-400"></div>
    </nav>
  );
};

export default Navbar;
