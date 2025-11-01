// src/pages/Home.jsx
import { useTranslation } from "react-i18next";

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold text-green-800">{t("welcome")}</h2>
      <p className="text-lg text-gray-600 mt-2">{t("tagline")}</p>
    </div>
  );
};

export default Home;
