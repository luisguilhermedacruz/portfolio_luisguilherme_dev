import { useTranslation } from "react-i18next";
// Atenção: o nome tem que ser IGUAL ao do arquivo, com "N" maiúsculo.
// No Windows "navbar" e "Navbar" funcionam, mas no servidor (Linux) quebra.
import style from "../styles/Navbar.module.css";
import ButtonsNav from "./ButtonsNav";
import Navlinks from "./Navlinks";

const Navbar = () => {
  const { t } = useTranslation();

  return (
    <header className={style.navbar_container}>
      <div className={style.navbar_mobile}>
        <a href="#home" className={style.title_mobile}>LG</a>
        <ButtonsNav />
      </div>

      <div className={style.navbar_desktop}>
        <a href="#home" className={style.navbar_texts}>
          <span className={style.title_desktop_name}>LUIS GUILHERME</span>
          <span className={style.title_desktop_sub}>{t("navbar.subtitle")}</span>
        </a>
        <Navlinks />
        <ButtonsNav />
      </div>
    </header>
  );
};

export default Navbar;
