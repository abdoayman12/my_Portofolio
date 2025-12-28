import { useTranslation } from "react-i18next";
import { FaGlobeAfrica, FaMapMarkedAlt } from "react-icons/fa";
import { LuMapPin } from "react-icons/lu";

function MapSec() {
    const { t } = useTranslation("contactMe/mapSec");
    return (
        <section id="map_section" className="MapSec">
            <div className="container">
                <div className="map-header">
                    <h2 className="map-title">
                        <FaMapMarkedAlt />
                        {t("My location")}
                    </h2>
                    <p className="map-subtitle">
                        {t("I work remotely, but you can locate me.")}
                    </p>
                </div>

                <div className="map-container">
                    <div className="symbolic-map">
                        <div className="map-pin">
                            <LuMapPin />
                        </div>
                        <div className="map-lines">
                            <div className="line horizontal"></div>
                            <div className="line vertical"></div>
                        </div>
                        <div className="location-text">
                            <h3>{t("Cairo, Egypt")}</h3>
                            <p>{t("Work with clients from all over the world")}</p>
                        </div>
                        <div className="map-dots">
                            {[...Array(20)].map((_, i) => (
                                // eslint-disable-next-line react-hooks/purity
                                <div style={{top: Math.floor(Math.random() * 430), left: Math.round(Math.random() * 830)}} key={i} className="dot"></div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="map-note">
                    <FaGlobeAfrica />
                    <span>{t("Work remotely with international clients - Time zone: GMT+2")}</span>
                </div>
            </div>
        </section>
    );
}

export default MapSec;
