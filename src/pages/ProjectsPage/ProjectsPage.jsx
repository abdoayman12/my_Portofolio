import CallToAction from '../../componatesAbout/CallToAction/CallToAction';
import AllProjects from '../../componatesProjects/AllProjects/AllProjects';
import ProjectsHero from '../../componatesProjects/ProjectsHero/ProjectsHero';
import './ProjectsPage.css';

function ProjectsPage() {
    return (
        <div>
            <ProjectsHero />
            <AllProjects />
            <CallToAction />
        </div>
    )
}

export default ProjectsPage