import { useTranslation } from 'react-i18next';
import { FaGithub } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function CallToAction() {
    const { t } = useTranslation('common');
    return (
        <section className='CallToAction'>
            <div className="container">
                <div className="content">
                    <h3>{t("Are you looking for someone who is enthusiastic about learning and working?")}</h3>
                    <p>
                        {t("As a passionate developer and self-learner, I seek opportunities to apply my knowledge and skills.Whether it's a small project or an internship, I'm eager to participate and add value.")}
                    </p>
                </div>
                <div className="btns">
                    <Link to={'/contactMe'} className='btn_prime'>
                        {t("Let's cooperate")}!
                    </Link>
                    <a 
                        href="https://github.com/abdoayman12" 
                        className="btn_sec"
                        target="_blank"
                        >
                        <FaGithub />
                        GitHub
                    </a>
                </div>
            </div>
        </section>
    )
}

export default CallToAction;