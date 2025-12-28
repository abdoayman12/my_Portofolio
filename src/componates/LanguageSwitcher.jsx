import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);

        // تغيير اتجاه الصفحة حسب اللغة
        document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = lng;
    };

    return (
        <div className="language-switcher">
            <button
                onClick={() => changeLanguage("en")}
                className={`lang-btn ${
                    currentLanguage === "en" ? "active" : ""
                }`}
                aria-label="Switch to English"
            >
                EN
            </button>

            <span className="separator">|</span>

            <button
                onClick={() => changeLanguage("ar")}
                className={`lang-btn ${
                    currentLanguage === "ar" ? "active" : ""
                }`}
                aria-label="التبديل إلى العربية"
            >
                AR
            </button>
        </div>
    );
};

export default LanguageSwitcher;
