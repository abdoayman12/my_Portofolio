import { FaLaptopCode, FaUsers } from "react-icons/fa";
import { GiOpenBook } from "react-icons/gi";
import { LiaProjectDiagramSolid } from "react-icons/lia";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

function LearningPath() {
  const { t } = useTranslation("about/LearningPath");
  const approaches = [
    {
      icon: <FaLaptopCode />,
      title: "Learning by doing",
      subTitle:
        "My favorite way to learn is by building real projects, even if they are simple at first.",
    },
    {
      icon: <GiOpenBook />,
      title: "Knowledge documentation",
      subTitle:
        "I document what I learn in notes and journals that help me with revision.",
    },
    {
      icon: <FaUsers />,
      title: "community participation",
      subTitle:
        "I follow developers on GitHub and participate in technical discussions on platforms like Stack Overflow.",
    },
    {
      icon: <LiaProjectDiagramSolid />,
      title: "Understanding the basics",
      subTitle:
        "I focus on understanding the basics well before moving on to advanced topics.",
    },
  ];
  return (
    <section className="learning_path">
      <h1 className="title">{t("My learning method")}</h1>
      <div className="container">
        <div className="learning">
          {approaches.map((item) => (
            <div className="card">
              <div className="icon">{item.icon}</div>
              <div className="content">
                <h4>{t(`${item.title}`)}</h4>
                <p>{t(`${item.subTitle}`)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="learning_resources">
          <h3>{t("Preferred learning resources")}:</h3>
          <div className="resources_list">
            <motion.span
              initial={{ scale: 0.3 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="resource-tag"
            >
              {t("FreeCodeCamp website")}
            </motion.span>
            <motion.span
              initial={{ scale: 0.3 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="resource-tag"
            >
              {t("React Documentation")}
            </motion.span>
            <motion.span
              initial={{ scale: 0.3 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="resource-tag"
            >
              {t("YouTube Tutorials")}
            </motion.span>
            <motion.span
              initial={{ scale: 0.3 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="resource-tag"
            >
              {t("Stack Overflow website")}
            </motion.span>
            <motion.span
              initial={{ scale: 0.3 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="resource-tag"
            >
              {t("GitHub Repositories")}
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LearningPath;
