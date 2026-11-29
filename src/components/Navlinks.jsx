import { useTranslation } from "react-i18next";
import style from "../styles/Navlinks.module.css";
import useActiveSection from "../hooks/useActiveSection";

// Lista fora do componente: assim ela não é recriada a cada render
const SECTIONS = ["home", "about", "projects", "experience", "skills"];

const Navlinks = () => {
  const { t } = useTranslation();
  const active = useActiveSection(SECTIONS);

  return (
    <nav className={style.links_container}>
      {/* .map() cria um link para cada item da lista */}
      {SECTIONS.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          className={active === id ? style.active : ""}
        >
          {t(`nav.${id}`)}
        </a>
      ))}
      <a href="#contact" className={style.button_contato}>
        {t("nav.contact")}
      </a>
    </nav>
  );
};

export default Navlinks;
