import { useTranslation } from "react-i18next";
import meImg from "/src/img/me.png";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

function About() {
    const { t } = useTranslation("main/about");
    return (
        <section className="about">
            <div className="container">
                <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ damping: 9, type: "spring", stiffness: 150 }}
                    viewport={{ once: true }}
                    className="image"
                >
                    <img src={meImg} alt="" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1.2 }}
                    viewport={{ once: true }}
                    className="content"
                >
                    <h2>{t("about me")}</h2>
                    <p>
                        {t(
                            "I'm abdullah ayman, a front-end developer specializingin building interactive web applications using React.I'm passionate about turning ideas into beautiful andseamless user interfaces. My programming journey began ayear ago, where I learned the basics through the Elzeroweb school YouTube channel. I specialized in Front-EndDevelopment because I love seeing results firsthand andthe direct impact on the user experience."
                        )}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}

export default About;
