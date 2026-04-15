// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";
import skill_1 from "/src/img/HTML.png";
import skill_2 from "/src/img/css3.svg";
import skill_3 from "/src/img/javaScript.svg";
import skill_4 from "/src/img/react.svg";
import skill_5 from "/src/img/TypeScript.png";
import skill_6 from "/src/img/tailwindCSS.png";

function MySkills() {
  const { t } = useTranslation("main/skills");
  const skillsData = [
    { title: "html", subTitle: "User Interface", img: skill_1 },
    { title: "css", subTitle: "User Interface", img: skill_2 },
    {
      title: "JavaScript",
      subTitle: "Interaction",
      img: skill_3,
    },
    { title: "TypeScript", subTitle: "Interaction", img: skill_5 },
    { title: "react JS | TS", subTitle: "library", img: skill_4 },
    { title: "Tailwind CSS", subTitle: "library", img: skill_6 },
  ];
  return (
    <section className="skills">
      <h2 className="title">{t("My Skills")}</h2>
      <div className="container">
        <AnimatePresence>
          {skillsData.map((item, index) => {
            return (
              <motion.div
                initial={{ scale: 0.4 }}
                whileInView={{ scale: 1 }}
                whileHover={{ transform: "translateY(-5px)" }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
                key={index}
                className="skill"
              >
                <img src={item.img} alt="" />
                <div className="info">
                  <h3>{item.title}</h3>
                  <p>{t(`${item.subTitle}`)}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default MySkills;
