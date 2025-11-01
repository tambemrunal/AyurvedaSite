// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const { t, i18n } = useTranslation();

  const changeLang = (lng) => i18n.changeLanguage(lng);

  return (
    <nav className="flex justify-between items-center bg-green-700 text-white px-6 py-4">
      <h1 className="text-xl font-bold">Dnyanesh Ayurved</h1>
      <div className="flex gap-4">
        <Link to="/">{t("home")}</Link>
        <Link to="/about">{t("about")}</Link>
        <Link to="/products">{t("products")}</Link>
        <Link to="/gallery">{t("gallery")}</Link>
        <Link to="/payment">{t("payment")}</Link>
        <Link to="/feedback">{t("feedback")}</Link>
        <Link to="/enquiry">{t("enquiry")}</Link>
      </div>
      <div>
        <button onClick={() => changeLang("en")} className="mx-1 px-2 py-1 bg-white text-green-700 rounded">
          EN
        </button>
        <button onClick={() => changeLang("mr")} className="mx-1 px-2 py-1 bg-white text-green-700 rounded">
          MR
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
