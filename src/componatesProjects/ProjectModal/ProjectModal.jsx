import { useParams } from 'react-router-dom';
import {dataProjects} from '../../componates/Projects/dataProjects';
import PageAnimate from '../../componates/PageAnimate';
import { useTranslation } from 'react-i18next';

function ProjectModal() {
    const { t } = useTranslation("projects/projectModal");
    const {projectID} = useParams();
    let project = dataProjects.find(item => item.id === +projectID);
    return (
        <PageAnimate>
            <section className='project_modal'>
                <div className="container">
                    <div className="image">
                        <img src={project.imageUrl} alt="" />
                    </div>
                    <div className="info">
                        <h2 className="title_project">{t(`${project.title}`)}</h2>
                        <h3 className='brief_dec'><span>{t("Brief description")}:</span> {t(`${project.subTitle}`)}</h3>
                        <p className="desc">{t(`${project.description}`)}</p>
                        <ul className='features'>
                            <h3>{t("Features")}</h3>
                            {
                                project.Features.map(item => (
                                    <li key={item}>{t(`${item}`)}</li>
                                ))
                            }
                        </ul>
                        <div className="tech">
                            {
                                project.tech.map((item, i) => (
                                    <span key={i}>{item}</span>
                                ))
                            }
                        </div>
                        <div className="links">
                            <a target='_blank' href={project.projectUrl} className='btn_prime'>{t("visit")}</a>
                            <a target='_blank' href={project.githubURL} className='btn_sec'>{t("View code")}</a>
                        </div>
                    </div>
                </div>
            </section>
        </PageAnimate>
    )
}

export default ProjectModal;