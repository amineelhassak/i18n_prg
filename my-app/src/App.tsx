import { useTranslation } from "react-i18next";

export default function App() {
  const { t, i18n } = useTranslation();
  const toggleLang = () => {
    const next = i18n.language === "en" ? "fr" : "en";
    void i18n.changeLanguage(next);
  };

  return (
    <>
      <div>{t("welcome")}</div>
      <button onClick={toggleLang}>{t("language")}</button>
    </>
  );
}


