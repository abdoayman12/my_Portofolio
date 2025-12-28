import CallToAction from '../../componatesAbout/CallToAction/CallToAction';
import HeroSec from '../../componatesAbout/HeroSec/HeroSec';
import LearningPath from '../../componatesAbout/LearningPath/LearningPath';
import MyStory from '../../componatesAbout/MyStory/MyStory';
import './aboutPage.css';

function AboutPage() {
    return (
        <div className='aboutPage'>
            <HeroSec />
            <MyStory />
            <LearningPath />
            <CallToAction />
        </div>
    )
}

export default AboutPage;