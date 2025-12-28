// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";

function MyStory() {
    const { t } = useTranslation("about/myStory");
    const timeLineData = [
        {
            year: "2024",
            title: "Discovering the passion for programming",
            position: "left",
            clear: false,
            subTitle:
                "I became curious about how websites and apps worked.I learned HTML and CSS for the first time and loved seeing the results directly on the screen.",
        },
        {
            year: "2025",
            title: "Dive into JavaScript and React",
            position: "right",
            clear: true,
            subTitle:
                "I discovered the power of JavaScript in making the web interactive.Then I moved on to React and loved the idea of ​​components and reuse.",
        },
        {
            year: "2026",
            title: "Building educational projects",
            position: "left",
            clear: true,
            subTitle:
                "I began applying what I learned through personal projects.Each project was a new challenge and helped me gain a deeper understanding.",
        },
        {
            year: "2026+",
            title: "Looking ahead",
            position: "right",
            clear: true,
            subTitle:
                "I'm looking to gain practical experience and specialize further in React.I dream of working on real projects that impact people's lives.",
        },
    ];
    return (
        <section className="myStory">
            <h2 className="title">{t("My learning journey")}</h2>
            <div className="time_line_items">
                <AnimatePresence>
                    {
                        timeLineData.map((item, index) => (
                            <motion.div
                                key={index}
                                className={`content_time ${item.clear ? "clear" : ""}`}
                                initial={{opacity: 0, y: 80}}
                                whileInView={{opacity: 1, y: 0}}
                                viewport={{once: true}}
                                transition={{duration: .4}}
                            >
                                <div className="year">{ t(`${item.year}`) }</div>
                                <div className={`time_item ${item.position}`}>
                                    <div className="content">
                                        <h3>{ t(`${item.title}`) }</h3>
                                        <p>{ t(`${item.subTitle}`) }</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    }
                </AnimatePresence>
            </div>
        </section>
    );
}

export default MyStory;
