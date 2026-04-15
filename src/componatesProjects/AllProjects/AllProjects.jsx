import { useState } from "react";
import { dataProjects } from "../../componates/Projects/dataProjects";
import ProjectCard from "../../componates/Projects/ProjectCard";
import { AnimatePresence } from "motion/react"
import { useTranslation } from "react-i18next";

function AllProjects() {
    const { t } = useTranslation("projects/allProjects");
    const btns = [
        { label: t("All projects"), id: "all"},
        { label: "HTML & CSS", id: "HC"},
        { label: "HTML & CSS & JS", id: "HCJ"},
        { label: "react / js", id: "react"},
        { label: "react / ts", id: "react_ts"},
    ];
    const [btnFilter, setBtnFilter] = useState("all");
    return (

        <section className="AllProjects">
            <h1 className="title">{t("my all projects")}</h1>
            <div className="container">
                <div className="btns">
                    {btns.map(btn => (
                        <button
                            className={`btn_Projects ${
                                btnFilter === btn.id ? "active" : ""
                            }`}
                            id={btn.id}
                            key={btn.id}
                            onClick={() => {
                                setBtnFilter(btn.id);
                            }}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>
                <div className="projectsItem">
                    <AnimatePresence>
                        {
                            btnFilter === 'all' ? (
                                dataProjects.map((project) => (
                                    <ProjectCard key={project.id} project={project} />
                                ))
                            ) : (
                                dataProjects.map((project) => (
                                    project.category === btnFilter ? (
                                        <ProjectCard key={project.id} project={project} />
                                    ) : (
                                        null
                                    )
                                ))
                            )
                        }
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

export default AllProjects;
