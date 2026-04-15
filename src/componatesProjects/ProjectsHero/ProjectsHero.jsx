import { useTranslation } from 'react-i18next';
import PageAnimate from '../../componates/PageAnimate';

function ProjectsHero() {
    const { t } = useTranslation("projects/heroProjects");
    return (
        <PageAnimate>
            <section className='ProjectsHero'>
                <div className="container">
                    <div className="hero_content">
                        <h1 className='title'>{t("my Portfolio")}</h1>
                        <p>
                            {t("explore my projects, which reflect my skills and passion for web development.each project presents a new challenge and innovative solution.")}
                        </p>
                        <div className="hero_stats">
                            <div className="info_item">
                                <span className="num">{t("15+")}</span>
                                <span className="text">{t("completed project")}</span>
                            </div>
                            <div className="info_item">
                                <span className="num">{t("100%")}</span>
                                <span className="text">{t("personal satisfaction")}</span>
                            </div>
                            <div className="info_item">
                                <span className="num">{t("6")}</span>
                                <span className="text">{t("key technologies")}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PageAnimate>
    )
}

export default ProjectsHero;