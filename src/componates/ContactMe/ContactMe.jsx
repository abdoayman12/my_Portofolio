import { FaFacebookMessenger, FaWhatsapp } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { useForm, ValidationError } from "@formspree/react";
import { FaCheck } from "react-icons/fa";
import { useState } from "react";
import { useTranslation } from "react-i18next";

function ContactMe() {
    const { t } = useTranslation("main/contactMe");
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
    ];
    const [state, handleSubmit] = useForm("mblnwqzn");
    const [inputs, setInputs] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    return (
        <section className="contact">
            <h2 className="title">{t("contact me")}</h2>
            <div className="container">
                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        handleSubmit(inputs);
                        setInputs({ name: "", email: "", message: "", subject: "" });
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
                        prefix="Name"
                        field="name"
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
                            setInputs({ ...inputs, message: e.target.value })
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
                            {t("Sent successfully")} <FaCheck />
                        </h4>
                    ) : null}
                </form>
                <div className="icons">
                    {ContactData.map((item) => {
                        return (
                            <div className="iconCard">
                                {item.icon}
                                <h4>{item.title}</h4>
                                <p>{item.info}</p>
                                <a target="_blank" href={item.link}>
                                    {t("Send Message")}
                                </a>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default ContactMe;
