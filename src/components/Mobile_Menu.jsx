import style from "../styles/MobileMenu.module.css";
import { useTranslation } from "react-i18next";
import { FaTimesCircle } from "react-icons/fa";

const SECTIONS = ["home", "about", "projects", "experience", "skills"];

const Mobile_Menu = ({ isMenuOpen, toggleMenu }) => {
  const { t } = useTranslation();

  return (
    <div
      className={`${style.menu_links_container} ${isMenuOpen ? style.open : ""}`}
    >
      <FaTimesCircle
        size={40}
        className={style.close_icon}
        onClick={toggleMenu}
      />

      {SECTIONS.map((id) => (
        <a key={id} href={`#${id}`} onClick={toggleMenu}>
          <span className={style.link_content}>{t(`nav.${id}`)}</span>
        </a>
      ))}

      <a href="#contact" onClick={toggleMenu} className={style.contact_link}>
        {t("nav.contact")}
      </a>
    </div>
  );
};

export default Mobile_Menu;
