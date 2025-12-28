import { Link } from "react-router-dom";
import PageAnimate from "../PageAnimate";
import { useTranslation } from "react-i18next";

function Home() {
    const { t, i18n } = useTranslation('main/home');
    return (
        <PageAnimate>
            <section className='home'>
                <div className="container_home">
                    <h1 className="title">
                        {t('hello my name')} <br /> <span>{t("abdullah")}</span>
                    </h1>
                    {
                        i18n.language === 'en' ? (
                            <p>{t("i'm is")} <span>{t("front-end")}</span> {t("developer")}</p>
                        ) : (
                            <p>{t("i'm is")} {t("developer")} <span>{t("front-end")}</span></p>
                        )
                    }
                    <div className="btns_home">
                        <Link to={'/projects'}>
                            <button className="btn_prime">
                                {t("view projects")}
                            </button>
                        </Link>
                        <Link to={"/contactMe"}>
                            <button className="btn_sec">
                                {t("contact me")}
                            </button>
                        </Link>
                    </div>
                </div>
            </section>
        </PageAnimate>
    )
}

export default Home;