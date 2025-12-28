import { Route, Routes } from "react-router-dom";
import Header from "./componates/header/Header";
import MainPage from "./pages/main/MainPage";
import Footer from "./componates/Footer/Footer";
import AboutPage from "./pages/aboutPage/AboutPage";
import ProjectsPage from "./pages/ProjectsPage/ProjectsPage";
import ScrollTop from "./ScrollTop";
import ProjectModal from "./componatesProjects/ProjectModal/ProjectModal";
import ContactMe from "./pages/contactMePage/ContactMe";
import { FaArrowUp } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

function App() {
    const [ btnScroll, setBtnScroll ] = useState(false);
    const { i18n  } = useTranslation();
    addEventListener("scroll", () => {
        scrollY >= 800 ? setBtnScroll(true) : setBtnScroll(false);
    });
    useEffect(() =>{
        const dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.dir = dir;
        document.documentElement.lang = i18n.language;
    }, [i18n.language]);
    return (
        <div className="App">
            <Header />
            <button
                onClick={() => {
                    scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`TOTop ${btnScroll ? "show" : ""}`}
            >
                <FaArrowUp />
            </button>
            <ScrollTop />
            <Routes>
                <Route path="/" element={<MainPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/contactMe" element={<ContactMe />} />
                <Route path="/project/:projectID" element={<ProjectModal />} />
            </Routes>
            <Footer />
        </div>
    );
}

export default App;
