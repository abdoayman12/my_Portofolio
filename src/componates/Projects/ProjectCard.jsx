import { FaGithub, FaLink } from "react-icons/fa";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react"
import { useTranslation } from "react-i18next";

function ProjectCard({ project }) {
    const Navi = useNavigate();
    const { t, i18n } = useTranslation("main/projects");
    return (
        <motion.div
            className="card"
            layout
            initial={{ transform: "scale(0.4)" }}
            animate={{ transform: "scale(1)" }}
            transition={{ type: 'spring', damping: 6, stiffness: 50 }}
        >
            <div>
                <img src={project.imageUrl} alt="project img" loading="lazy"/>
                <div className="info">
                    <h4 className="title_project">{t(`${project.title}`)}</h4>
                    <p className="desc">{t(`${project.subTitle}`)}</p>
                </div>
            </div>
            <div className="btn">
                <div className="icons_btns">
                    <a
                        className="icon"
                        target="_blank"
                        href={project.githubURL}
                    >
                        <FaGithub />
                    </a>
                    <a
                        className="icon"
                        target="_blank"
                        href={project.projectUrl}
                    >
                        <FaLink />
                    </a>
                </div>
                <button
                    onClick={() => Navi(`/project/${project.id}`)}
                    className="viewModal btn_sec"
                >
                    {t("view more")} {i18n.language === 'en' ? <FaArrowRightLong /> : <FaArrowLeftLong />}
                </button>
            </div>
        </motion.div>
    );
}

export default ProjectCard;
