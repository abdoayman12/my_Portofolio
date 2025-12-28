import {
    FaClock,
    FaFacebookMessenger,
    FaMapMarkerAlt,
    FaWhatsapp,
} from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { useForm, ValidationError } from "@formspree/react";
import { FaCheck } from "react-icons/fa";
import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

function ContactMain() {
    const { t } = useTranslation("contactMe/contactMain");
    const ContactData = [
        {
            id: 1,
            icon: <MdOutlineMail />,
            title: "Email",
            info: "emanmohshehtta@gmail.com",
            link: "mailto:emanmohshehtta@gmail.com",
        },
        {
            id: 2,
            icon: <FaFacebookMessenger />,
            title: "Messenger",
            info: "Abdullah Kamal",
            link: "https://m.me/abdullah.kamal.579234",
        },
        {
            id: 3,
            icon: <FaWhatsapp />,
            title: "WhatsApp",
            info: "01112177840",
            link: "https://api.whatsapp.com/send?phone=01112177840",
        },
        {
            id: 4,
            icon: <FaMapMarkerAlt />,
            title: "the site",
            info: "Cairo, Egypt",
            link: "#map_section",
        },
        {
            id: 5,
            icon: <FaClock />,
            title: "Working hours",
            info: "Sunday - Thursday: 8 AM - 4 PM",
            link: null,
        },
    ];
    const [state, handleSubmit] = useForm("mblnwqzn");
    const [inputs, setInputs] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    return (
        <motion.section
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{duration: 1}}
            viewport={{ once: true }}
            className="contactMain"
        >
            <div className="container">
                <div className="left_form">
                    <div className="form_header">
                        <h2>{t("Send a Message")}</h2>
                        <p>
                            {t("Fill out the form and I will get back to you with in 24 hours.")}
                        </p>
                    </div>
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleSubmit(inputs);
                            setInputs({
                                name: "",
                                email: "",
                                message: "",
                                subject: "",
                            });
                        }}
                    >
                        <input
                            type="text"
                            placeholder={t("Your Full Name")}
                            id="name"
                            name="name"
                            value={inputs.name}
                            onChange={(e) =>
                                setInputs({ ...inputs, name: e.target.value })
                            }
                            required
                        />
                        <ValidationError
                            prefix="Message"
                            field="message"
                            errors={state.errors}
                        />
                        <input
                            id="email"
                            type="email"
                            placeholder={t("Your Email")}
                            name="email"
                            value={inputs.email}
                            onChange={(e) =>
                                setInputs({ ...inputs, email: e.target.value })
                            }
                            required
                        />
                        <ValidationError
                            prefix="Email"
                            field="email"
                            errors={state.errors}
                        />
                        <input
                            type="text"
                            id="subject"
                            name="subject"
                            placeholder={t("Subject Of The Message")}
                            value={inputs.subject}
                            onChange={(e) =>
                                setInputs({
                                    ...inputs,
                                    subject: e.target.value,
                                })
                            }
                            required
                        />
                        <ValidationError
                            prefix="Subject"
                            field="subject"
                            errors={state.errors}
                        />
                        <textarea
                            id="message"
                            name="message"
                            placeholder={t("Your Message")}
                            rows={10}
                            value={inputs.message}
                            onChange={(e) =>
                                setInputs({
                                    ...inputs,
                                    message: e.target.value,
                                })
                            }
                            required
                        ></textarea>
                        <ValidationError
                            prefix="Message"
                            field="message"
                            errors={state.errors}
                        />
                        <button
                            className="btn_prime"
                            type="submit"
                            disabled={state.submitting}
                        >
                            {state.submitting ? t("submitting") : t("submit")}
                        </button>
                        {state.succeeded ? (
                            <h4 className="send_message">
                                Sent successfully <FaCheck />
                            </h4>
                        ) : null}
                    </form>
                </div>
                <div className="right_links">
                    <div className="right_links_header">
                        <h2>{t("Contact information")}</h2>
                        <p>{t("You can contact me through any of these methods.")}</p>
                    </div>
                    {ContactData.map((item) => {
                        return (
                            <div className="iconCard">
                                <div className="icon">{item.icon}</div>
                                <div className="content_icon">
                                    <h4>{t(`${item.title}`)}</h4>
                                    {item.link ? (
                                        <a
                                            target={
                                                item.link.startsWith("#")
                                                    ? "_self"
                                                    : "_blank"
                                            }
                                            href={item.link}
                                        >
                                            {t(`${item.info}`)}
                                        </a>
                                    ) : (
                                        <span>{t(`${item.info}`)}</span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </motion.section>
    );
}

export default ContactMain;
