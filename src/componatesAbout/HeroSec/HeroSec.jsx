import meimg from "/src/img/me.png";
import { FaGraduationCap } from "react-icons/fa";
import { FaRocket } from "react-icons/fa";
import PageAnimate from "../../componates/PageAnimate";
import { useTranslation } from "react-i18next";

function HeroSec() {
    const { t } = useTranslation("about/heroAbout");
    return (
        <PageAnimate>
            <section className="hero">
                <div className="container">
                    <div className="image">
                        <img src={meimg} alt="" />
                        <div className="imgFrame"></div>
                    </div>
                    <div className="content">
                        <h1 className="section-title">
                            {t("Front-End developer enthusiast")}
                        </h1>
                        <p>
                            {t(
                                "Hello! I'm Abdullah Ayman, a passionate front-enddeveloper who's constantly learning and building. Ispecialize in React and JavaScript, and I strive to turnmy ideas into beautiful, interactive web applications."
                            )}
                        </p>
                        <div className="learning-status">
                            <div className="status-item">
                                <FaGraduationCap />
                                <span>
                                    {t(
                                        "In a phase of continuous learning and development"
                                    )}
                                </span>
                            </div>
                            <div className="status-item">
                                <FaRocket />
                                <span>
                                    {t("Ready for new projects and challenges")}
                                </span>
                            </div>
                        </div>
                        <div className="quick-info">
                            <div className="info-item">
                                <span className="info-label">
                                    {t("the condition")}:{" "}
                                </span>
                                <span className="info-value">
                                    {t("active learner")}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">
                                    {t("Field")}:{" "}
                                </span>
                                <span className="info-value">
                                    {t("Front-End Development")}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">
                                    {t("passion")}:{" "}
                                </span>
                                <span className="info-value">
                                    {t("Building web applications")}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PageAnimate>
    );
}

export default HeroSec;
