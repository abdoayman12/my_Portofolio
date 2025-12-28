import ContactCTA from '../../componatesContactMe/ContactCTA/ContactCTA';
import ContactHero from '../../componatesContactMe/ContactHero/ContactHero';
import ContactMain from '../../componatesContactMe/ContactMain/ContactMain';
import MapSec from '../../componatesContactMe/MapSec/MapSec';
import './contactMe.css';

function ContactMe() {
    return (
        <div>
            <ContactHero />
            <ContactMain />
            <MapSec />
            <ContactCTA />
        </div>
    )
}

export default ContactMe;