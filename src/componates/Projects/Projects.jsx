import { useTranslation } from "react-i18next";
import { dataProjects } from "./dataProjects.js";
import ProjectCard from "./ProjectCard.jsx";

function Projects() {
    const { t } = useTranslation("main/projects");
    return (
        <section className="projects">
            <h2 className="title">{t("my projects")}</h2>
            <div className="container">
                {dataProjects.slice(0, 12).map((project) => {
                    return (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    );
                })}
            </div>
        </section>
    );
}

export default Projects;
