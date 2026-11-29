import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { TiThMenu } from "react-icons/ti";
import style from "../styles/ButtonsNav.module.css";
import Mobile_Menu from "./Mobile_Menu";

const ChangeLanguage = () => {
  const { i18n } = useTranslation();
  // O navegador pode informar "pt-BR" ou "en-US".
  // .slice(0, 2) pega só as 2 primeiras letras: "pt-BR" vira "pt".
  // Assim a comparação com "pt" / "en" funciona.
  const activeLanguage = (i18n.resolvedLanguage || i18n.language || "pt").slice(0, 2);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className={style.change_language_container}>
      <span
        className={`${style.language_option} ${
          activeLanguage === "pt" ? style.active : ""
        }`}
        onClick={() => changeLanguage("pt")}
      >
        PT
      </span>
      <span className={style.language_separator}>|</span>
      <span
        className={`${style.language_option} ${
          activeLanguage === "en" ? style.active : ""
        }`}
        onClick={() => changeLanguage("en")}
      >
        EN
      </span>
    </div>
  );
};

const ButtonsNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <div className={style.buttons_nav}>
        <ChangeLanguage />
        <TiThMenu onClick={toggleMenu} className={style.menu_icon} />
      </div>

      {/* Passando as props */}
      <Mobile_Menu isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
    </>
  );
};

export default ButtonsNav;
