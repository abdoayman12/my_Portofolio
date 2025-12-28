import "./header.css";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from "../LanguageSwitcher";

function Header() {
    const [onScroll, setOnScroll] = useState(false);
    const loaction = useLocation();
    const { t } = useTranslation('common');
    addEventListener("scroll", () => {
        scrollY >= 70 ? setOnScroll(true) : setOnScroll(false);
    })
    return (
        <header className={onScroll ? "onscroll" : ""}>
            <div className="container">
                <Link to={"/"}>
                    <h2>{t("abdullah")}</h2>
                </Link>
                <nav>
                    <ul>
                        <li>
                            <Link
                                className={
                                    loaction.pathname === "/" ? "active" : ""
                                }
                                to="/"
                            >
                                {t("home")}
                            </Link>
                        </li>
                        <li>
                            <Link
                                className={
                                    loaction.pathname === "/about" ? "active" : ""
                                }
                                to="/about"
                            >
                                {t("about")}
                            </Link>
                        </li>
                        <li>
                            <Link
                                className={
                                    loaction.pathname === "/projects"
                                        ? "active"
                                        : ""
                                }
                                to="/projects"
                            >
                                {t("projects")}
                            </Link>
                        </li>
                        <li>
                            <Link
                                className={
                                    loaction.pathname === "/contactMe"
                                        ? "active"
                                        : ""
                                }
                                to="/contactMe"
                            >
                                {t("contact me")}
                            </Link>
                        </li>
                    </ul>
                </nav>
                <LanguageSwitcher />
            </div>
        </header>
    );
}

export default Header;
