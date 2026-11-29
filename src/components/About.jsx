import { useTranslation } from "react-i18next";
import style from "../styles/About.module.css";
import SectionTitle from "./SectionTitle";
// A mesma foto do fundo da Home: ela já é quadrada, com o rosto no centro
import AboutImage from "../assets/fundo_1.jpg";

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className={style.about_container}>
      <div className={style.text_side}>
        <SectionTitle ghost={t("about.ghost")} title={t("about.title")} />
        <p>{t("about.p1")}</p>
        <p>{t("about.p2")}</p>
        <p>{t("about.p3")}</p>
        <p>{t("about.p4")}</p>
      </div>

      <img
        src={AboutImage}
        alt={t("about.photo_alt")}
        className={style.photo}
      />
    </section>
  );
};

export default About;
