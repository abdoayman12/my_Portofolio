// ContactCTA.jsx
import { useTranslation } from "react-i18next";
import { FaEnvelope, FaGithub } from "react-icons/fa";

const ContactCTA = () => {
    const { t } = useTranslation("contactMe/ContactCTA");
    return (
        <section className="contact_cta">
            <h1 className="title">{t("Call to Action")}</h1>
            <div className="container">
                <div className="cta_content">
                    <h2 className="cta_title">{t("Let's create something amazing together")}</h2>
                    <p className="cta_text">
                        {t("I'm passionate about turning ideas into reality. Whether you're starting a new project, want to improve your existing website, or need technical advice, I'm here to help.")}
                    </p>
                    <div className="cta_btns">
                        <a
                            href="mailto:emanmohshehtta@gmail.com"
                            className="btn_prime"
                        >
                            <FaEnvelope />
                            {t("Message me now")}
                        </a>
                        <a
                            href="https://github.com/abdoayman12"
                            className="btn_sec"
                        >
                            <FaGithub />
                            github
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactCTA;
