import { FaEnvelopeOpenText } from "react-icons/fa";
import PageAnimate from "../../componates/PageAnimate";
import { useTranslation } from "react-i18next";

function ContactHero() {
    const { t } = useTranslation("contactMe/heroContact");
    return (
        <PageAnimate>
            <section className="contactHero">
                <div className="container">
                    <div className="content">
                        <h1 className="contact_title">
                            <span className="text">
                                {t("Let's get in touch")}{" "}
                            </span>
                            <span className="accent">
                                {t("and start your project")}
                            </span>
                        </h1>
                        <p>
                            {t(
                                "I'd love to hear your ideas! Whether you have a project in mind, need technical advice, or just want to say hello, feel free to get in touch."
                            )}
                        </p>
                    </div>
                    <div className="hero_decoration">
                        <div className="decoration_line"></div>
                        <FaEnvelopeOpenText />
                        <div className="decoration_line"></div>
                    </div>
                </div>
            </section>
        </PageAnimate>
    );
}

export default ContactHero;
