import { useTranslation } from "react-i18next";
import style from "../styles/Home.module.css";
import backgroundImage from "../assets/fundo_1.jpg";
import PerfilImage from "../assets/perfil.jpg";

const Home = () => {
  const { t } = useTranslation();

  return (
    // id="home" => é para cá que o link "#home" do menu leva
    <section
      id="home"
      className={style.home_container}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className={style.welcome_text_container}>
        <h1 className={style.welcome_text}>{t("home.welcome")}</h1>
        <h1 className={style.welcome_text_2}>{t("home.welcome2")}</h1>
      </div>

      <img
        src={PerfilImage}
        alt={t("home.description")}
        className={style.profile_picture}
      />

      {/*
        Dividimos a frase em pedaços para deixar só algumas palavras em negrito.
        <strong> = negrito com significado ("isso é importante").
      */}
      <p className={style.about_text}>
        {t("home.about_1")} <strong>Luis Guilherme</strong> {t("home.about_2")}{" "}
        <strong>{t("home.role")}</strong>
      </p>

      {/* Botão do Figma mobile. No desktop ele some (o CONTATO já está na navbar) */}
      <a href="#contact" className={style.contact_button}>
        {t("nav.contact")}
      </a>
    </section>
  );
};

export default Home;
