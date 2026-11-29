import { useTranslation } from "react-i18next";
import style from "../styles/Contact.module.css";
import SectionTitle from "./SectionTitle";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import { CONTACT } from "../data/links";

const Contact = () => {
  const { t } = useTranslation();

  const buttons = [
    // "mailto:" abre o programa de e-mail do visitante já com seu endereço
    { label: t("contact.email"), href: `mailto:${CONTACT.email}`, icon: FaEnvelope },
    { label: t("contact.linkedin"), href: CONTACT.linkedin, icon: FaLinkedin },
    { label: t("contact.github"), href: CONTACT.github, icon: FaGithub },
  ];

  return (
    <section id="contact" className={style.contact_container}>
      <SectionTitle ghost={t("contact.ghost")} title={t("contact.title")} />
      <p className={style.text}>{t("contact.text")}</p>

      <div className={style.buttons}>
        {buttons.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" className={style.button}>
            <Icon aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>

      <footer className={style.footer}>
        © {new Date().getFullYear()} · {t("footer.text")}
      </footer>
    </section>
  );
};

export default Contact;
