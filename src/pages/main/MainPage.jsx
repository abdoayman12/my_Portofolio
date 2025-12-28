import About from "../../componates/about/About";
import ContactMe from "../../componates/ContactMe/ContactMe";
import Home from "../../componates/home/Home";
import MySkills from "../../componates/MySkills/MySkills";
import Projects from "../../componates/Projects/Projects";
import './main.css';

function MainPage() {
    return (
        <div className="main">
            <Home />
            <About />
            <MySkills />
            <Projects />
            <ContactMe />
        </div>
    );
}

export default MainPage;
