import "./footer.css";
import { FaLinkedin } from "react-icons/fa6";
import { FaFacebook, FaGithub } from "react-icons/fa";
import { useTranslation } from "react-i18next";

function Footer() {
    const { t, i18n  } = useTranslation('common');
    return (
        <footer>
            <div className="container">
                <h3>{t("abdullah")}</h3>
                <p>© {t(`${new Date().getFullYear()}`)} {t("ABDULLAH. ALL yeu reserved")}</p>
                <div className="icons">
                    <a target="_blank" href="">
                        <FaLinkedin />
                    </a>
                    <a target="_blank" href="">
                        <FaFacebook />
                    </a>
                    <a target="_blank" href="https://github.com/abdoayman12">
                        <FaGithub />
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;