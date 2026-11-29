import { useTranslation } from "react-i18next";
import style from "../styles/Skills.module.css";
import SectionTitle from "./SectionTitle";
import { FaPython, FaChartBar, FaGitAlt, FaHtml5, FaReact, FaTable } from "react-icons/fa";
import { SiPostgresql, SiSupabase } from "react-icons/si";

/*
  As habilidades ficam numa LISTA (array) de objetos.
  Para adicionar uma nova, é só copiar uma linha e mudar.
  learning: true => mostra a etiqueta "estudando".
*/
const DATA_SKILLS = [
  { name: "SQL · PostgreSQL", icon: SiPostgresql },
  { name: "Power BI", icon: FaChartBar, learning: true },
  { name: "Python", icon: FaPython },
  { name: "Excel · Google Sheets", icon: FaTable },
  { name: "Supabase", icon: SiSupabase },
];

const OTHER_SKILLS = [
  { name: "Git · GitHub", icon: FaGitAlt },
  { name: "HTML · CSS", icon: FaHtml5 },
  { name: "React", icon: FaReact },
];

// Componente pequeno, usado só aqui: desenha UM cartão
const SkillCard = ({ skill, learningLabel }) => {
  const Icon = skill.icon; // ícone guardado numa variável vira componente
  return (
    <li className={style.card}>
      <Icon className={style.icon} aria-hidden="true" />
      <span className={style.name}>{skill.name}</span>
      {skill.learning && <span className={style.badge}>{learningLabel}</span>}
    </li>
  );
};

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className={style.skills_container}>
      <SectionTitle ghost={t("skills.ghost")} title={t("skills.title")} />

      <h3 className={style.group_title}>{t("skills.data_title")}</h3>
      <ul className={style.grid}>
        {DATA_SKILLS.map((skill) => (
          <SkillCard key={skill.name} skill={skill} learningLabel={t("skills.learning")} />
        ))}
      </ul>

      <h3 className={style.group_title}>{t("skills.other_title")}</h3>
      <ul className={style.grid}>
        {OTHER_SKILLS.map((skill) => (
          <SkillCard key={skill.name} skill={skill} learningLabel={t("skills.learning")} />
        ))}
      </ul>
    </section>
  );
};

export default Skills;
